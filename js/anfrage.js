/* Anfrage in vier Schritten mit mitwachsendem „Bestellzettel“.
   Arten: torte (Eistorte, Vorlauf laut inhalte.js), gruppe (Tisch für eine Gruppe), frage.
   Vorbelegung per URL: ?art=torte&anlass=Geburtstag&personen=12&sorte=Vanille&sorte=Erdbeer&bild=ja
   Testmodus: localhost, 127.0.0.1, [::1], *-vorschau.* und *.github.io (geschützte Vorschau) senden nichts und zeigen die Danke-Ansicht.
   Ohne JavaScript: normaler POST an /api/anfrage (Worker bzw. PHP), Antwort 303 auf danke.html. */
import { DATEN, mail } from "./daten.js";
import { eistorten } from "./inhalte.js";
import { feiertage } from "./seite.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const f = $("[data-formular]");
const TESTMODUS = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || /-vorschau\./.test(location.hostname) || /\.github\.io$/.test(location.hostname);
const ART = { torte: "Eistorte", gruppe: "Tisch für eine Gruppe", frage: "Frage an das Eiscafé" };
const datumDe = (iso) => (iso ? new Date(iso + "T12:00:00").toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "long", year: "numeric" }) : "");
const isoIn = (tage) => { const d = new Date(Date.now() + tage * 864e5); return new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };

if (f) {
  const schritte = $$("[data-schritt]", f), fortschritt = $("[data-fortschritt]", f);
  const zurueck = $("[data-zurueck]", f), weiter = $("[data-weiter]", f), senden = $(".formular__senden", f);
  let aktuell = 0;
  f.elements.start.value = String(Date.now());

  /* Vorbelegung aus dem Planer */
  const p = new URLSearchParams(location.search);
  if (ART[p.get("art")]) f.elements.art.value = p.get("art");
  if (p.get("personen")) f.elements.personen.value = Math.max(1, Math.min(80, parseInt(p.get("personen"), 10) || 10));
  if (p.get("anlass")) { const o = [...f.elements.anlass.options].find((x) => x.value === p.get("anlass")); if (o) o.selected = true; }
  p.getAll("sorte").forEach((s) => { const c = $$('input[name="sorte"]', f).find((x) => x.value === s); if (c) c.checked = true; });
  if (p.get("bild") === "ja" || p.get("bild") === "nein") f.elements.bild.value = p.get("bild");
  try { const t = sessionStorage.getItem("dare-schriftzug"); if (t) f.elements.schriftzug.value = t; } catch {}
  const vorbelegt = p.get("art") === "torte";

  const werte = () => ({
    art: f.elements.art.value, anlass: f.elements.anlass.value, personen: +f.elements.personen.value || 0,
    sorten: $$('input[name="sorte"]:checked', f).map((c) => c.value), bild: f.elements.bild.value, schriftzug: f.elements.schriftzug.value.trim(),
    datum: f.elements.datum.value, uhrzeit: f.elements.uhrzeit.value,
    name: f.elements.name.value.trim(), email: f.elements.email.value.trim(), telefon: f.elements.telefon.value.trim(), nachricht: ($$('[name="nachricht"]', f).find((n) => !n.disabled)?.value || "").trim(),
  });
  const minTage = () => (f.elements.art.value === "torte" ? eistorten.vorlauf_tage : 0);

  /* Felder je Art */
  const artFelder = () => {
    const a = f.elements.art.value;
    $$("[data-nur]", f).forEach((el) => { const an = el.dataset.nur.split(" ").includes(a); el.hidden = !an; $$("input, select, textarea", el).forEach((i) => (i.disabled = !an)); });
    f.elements.datum.min = isoIn(minTage());
    $("[data-datum-hilfe]", f).textContent = a === "torte" ? `Bitte mindestens ${eistorten.vorlauf_tage} Tage im Voraus, also frühestens ${datumDe(isoIn(eistorten.vorlauf_tage))}.` : "Ihr Wunschtag.";
    $("label[for=datum]", f).firstChild.textContent = a === "torte" ? "Abholtag " : "Datum ";
    $("label[for=uhrzeit]", f).firstChild.textContent = a === "torte" ? "Abholzeit " : "Uhrzeit ";
  };

  /* Bestellzettel */
  const zeigen = () => {
    const w = werte();
    const z = {
      art: ART[w.art],
      details: w.art === "torte" ? [w.anlass, w.personen ? `etwa ${w.personen} Personen` : "", w.sorten.join(", ") || "Sorten noch offen", w.bild === "ja" ? "mit Bild auf Esspapier" : "ohne Bild", w.schriftzug ? `Schriftzug „${w.schriftzug}“` : ""].filter(Boolean).join(", ")
        : w.art === "gruppe" ? [w.personen ? `${w.personen} Personen` : "", w.anlass].filter(Boolean).join(", ") || "noch offen" : "–",
      termin: w.art === "frage" ? "–" : w.datum ? datumDe(w.datum) + (w.uhrzeit ? `, ${w.uhrzeit} Uhr` : "") : "noch offen",
      kontakt: [w.name, w.email, w.telefon].filter(Boolean).join(", ") || "noch offen",
    };
    Object.entries(z).forEach(([k, v]) => $$(`[data-z="${k}"]`).forEach((dd) => (dd.textContent = v)));
    const body = [`Guten Tag,`, ``, `ich möchte anfragen: ${z.art}`, w.art !== "frage" ? `Details: ${z.details}` : null, w.art !== "frage" ? `Termin: ${z.termin}` : null,
      w.nachricht ? `\nNachricht: ${w.nachricht}` : null, ``, `Name: ${w.name}`, w.telefon ? `Telefon: ${w.telefon}` : null, ``, `Viele Grüße`].filter((x) => x !== null).join("\n");
    $$("[data-mail-zusammenfassung]").forEach((a) => (a.href = mail(`Anfrage: ${z.art}`, body)));
  };

  /* Prüfen */
  const fehler = (feld, msg) => {
    const el = document.getElementById(feld.id + "-fehler");
    feld.setAttribute("aria-invalid", msg ? "true" : "false");
    if (el) { el.hidden = !msg; el.textContent = msg || ""; }
    return !msg;
  };
  const pruefe = (feld) => {
    if (!feld || feld.disabled) return true;
    const v = feld.value.trim();
    switch (feld.name) {
      case "personen": return fehler(feld, +v >= 1 && +v <= 80 ? "" : "Bitte zwischen 1 und 80 Personen angeben.");
      case "datum":
        if (!v) return fehler(feld, "Bitte einen Tag wählen.");
        if (v < isoIn(minTage())) return fehler(feld, minTage() ? `Eistorten bitte mindestens ${minTage()} Tage vorher bestellen, also ab ${datumDe(isoIn(minTage()))}.` : "Das Datum liegt in der Vergangenheit.");
        if (new Date(v + "T12:00:00").getDay() === DATEN.ruhetag && !(DATEN.feiertagOffen && feiertage(+v.slice(0, 4))[v])) return fehler(feld, "Montag ist Ruhetag. Bitte einen anderen Tag wählen.");
        return fehler(feld, "");
      case "nachricht": return fehler(feld, f.elements.art.value === "frage" && v.length < 5 ? "Bitte schreiben Sie kurz Ihre Frage." : v.length > 2000 ? "Bitte höchstens 2000 Zeichen." : "");
      case "name": return fehler(feld, v.length >= 2 ? "" : "Bitte Ihren Namen eintragen.");
      case "email":
        if (!v) return fehler(feld, "Bitte Ihre E-Mail-Adresse eintragen, damit wir antworten können.");
        return fehler(feld, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Bitte eine gültige E-Mail-Adresse eintragen, z. B. name@beispiel.de.");
      case "telefon": return fehler(feld, !v || v.replace(/\D/g, "").length >= 6 ? "" : "Die Telefonnummer scheint zu kurz.");
    }
    return true;
  };
  const pruefeSchritt = (el) => {
    const felder = $$("[aria-describedby]", el).filter((i) => !i.disabled && !i.closest("[hidden]"));
    const ok = felder.map(pruefe);
    const erstes = felder[ok.indexOf(false)];
    if (erstes) erstes.focus();
    return !erstes;
  };
  f.addEventListener("focusout", (e) => { if (e.target.matches("[aria-describedby]") && e.target.value !== "") pruefe(e.target); });
  f.addEventListener("input", (e) => {
    if (e.target.getAttribute("aria-invalid") === "true") pruefe(e.target);
    if (e.target.name === "art") artFelder();
    if (e.target.name === "sorte") { const voll = $$('input[name="sorte"]:checked', f).length >= 3; $$('input[name="sorte"]', f).forEach((c) => (c.disabled = voll && !c.checked)); }
    zeigen();
  });
  f.addEventListener("change", zeigen);

  /* Schritte */
  const gehe = (i, fokus = true) => {
    aktuell = i;
    schritte.forEach((s, k) => s.classList.toggle("ist-aktiv", k === i));
    zurueck.hidden = i === 0;
    weiter.hidden = i === schritte.length - 1;
    senden.hidden = i !== schritte.length - 1;
    $("[data-senden-bereich]", f).hidden = i !== schritte.length - 1;
    fortschritt.textContent = `Schritt ${i + 1} von ${schritte.length}`;
    if (fokus) {
      const ziel = $("input:not([disabled]):not([type=hidden]), select:not([disabled]), textarea:not([disabled])", schritte[i]);
      ziel?.focus({ preventScroll: true });
      (window.__lenis ? window.__lenis.scrollTo(f, { offset: -110, immediate: true }) : f.scrollIntoView({ block: "start" }));
    }
  };
  $("[data-navi]", f).hidden = false;
  weiter.addEventListener("click", () => { if (pruefeSchritt(schritte[aktuell])) gehe(aktuell + 1); });
  zurueck.addEventListener("click", () => gehe(aktuell - 1));
  f.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.matches("input:not([type=checkbox]):not([type=radio])") && aktuell < schritte.length - 1) { e.preventDefault(); weiter.click(); }
  });

  /* Absenden */
  const sendeFehler = $("[data-sende-fehler]", f);
  f.addEventListener("submit", async (e) => {
    e.preventDefault();
    for (let i = 0; i < schritte.length; i++) {
      if (!pruefeSchritt(schritte[i])) { if (i !== aktuell) { gehe(i, false); pruefeSchritt(schritte[i]); } return; }
    }
    senden.disabled = true; const alt = senden.textContent; senden.textContent = "Wird gesendet …"; sendeFehler.hidden = true;
    try {
      if (!TESTMODUS) {
        const r = await fetch(f.action, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ ...werte(), website: f.elements.website.value, start: f.elements.start.value }) });
        if (!r.ok) throw new Error("Status " + r.status);
      } else await new Promise((r) => setTimeout(r, 500));
      f.hidden = true; $(".zettel").hidden = true;
      const d = $("[data-danke]"); d.hidden = false; $("[data-test]", d).hidden = !TESTMODUS; d.focus();
    } catch {
      sendeFehler.hidden = false; sendeFehler.textContent = "";
      sendeFehler.append("Die Anfrage ist nicht angekommen. Ihre Eingaben sind noch da. Bitte erneut versuchen oder ");
      const a = document.createElement("a"); a.href = $("[data-mail-zusammenfassung]").href; a.textContent = "direkt per E-Mail senden"; sendeFehler.append(a, ".");
    } finally { senden.disabled = false; senden.textContent = alt; }
  });

  artFelder(); zeigen(); gehe(vorbelegt ? 1 : 0, false);
}
