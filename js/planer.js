/* Eistorten-Planer: Anlass, Personen, bis zu drei Sorten aus der echten Sortenliste, Bild auf Esspapier.
   Die Torte rechts wächst mit (Schichten in Sortenfarben, Bildfeld, Schriftzug, Krone).
   „Anfrage vorbereiten“ führt nach anfrage.html und füllt die Anfrage vor:
   Auswahl per URL (?art=torte&anlass=…&personen=…&sorte=…&bild=ja), der Schriftzug nur über sessionStorage (keine Namen in der URL).
   Preise für Eistorten sind nicht belegt – es wird kein Preis berechnet. */
import { sorten, eistorten } from "./inhalte.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const f = $("[data-planer]");
if (f) {
  const farbe = Object.fromEntries(sorten.map((s) => [s.n, s.farbe]));
  const MAX = 3;
  const svg = $("[data-torte]"), schichten = $("[data-torte-schichten]", svg), bild = $("[data-torte-bild]", svg), schrift = $("[data-torte-schrift]", svg);
  const info = $("[data-torte-info]"), weiter = $("[data-planer-weiter]");
  const plus = $("[data-plus]", f), minus = $("[data-minus]", f), pers = f.elements.personen;
  const frueh = new Date(Date.now() + eistorten.vorlauf_tage * 864e5).toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" });

  const werte = () => ({
    anlass: f.elements.anlass.value,
    personen: Math.max(4, Math.min(60, parseInt(pers.value, 10) || 10)),
    sorten: $$('input[name="sorte"]:checked', f).map((c) => c.value),
    bild: f.elements.bild.value,
    text: f.elements.schriftzug.value.trim().slice(0, 30),
  });

  const zeichne = () => {
    const w = werte();
    const voll = w.sorten.length >= MAX;
    $$('input[name="sorte"]', f).forEach((c) => (c.disabled = voll && !c.checked));
    $("[data-sorten-zahl]", f).textContent = `${w.sorten.length} von ${MAX} gewählt`;
    const liste = w.sorten.length ? w.sorten : ["Vanille"];
    const hoehe = 70 + Math.min(50, (w.personen - 4) * 1.1), breite = 150 + Math.min(70, w.personen * 1.4);
    const x = 150 - breite / 2, unten = 300, h = hoehe / liste.length, oben = unten - hoehe;
    schichten.innerHTML = liste.map((s, i) => `<rect x="${x}" y="${unten - (i + 1) * h}" width="${breite}" height="${h + 0.5}" fill="${farbe[s] || "#F4E7B8"}"/>`).join("")
      + `<rect x="${x}" y="${oben}" width="${breite}" height="${hoehe}" fill="none" stroke="#FFFFFF" stroke-width="5" rx="6"/>`
      + Array.from({ length: Math.round(breite / 22) }, (_, i) => `<circle cx="${x + 11 + i * 22}" cy="${oben - 2}" r="10" fill="#FFFFFF"/>`).join("");
    svg.querySelector("[data-torte-krone]").setAttribute("transform", `translate(150 ${oben - 40})`);
    bild.style.display = w.bild === "ja" ? "" : "none";
    bild.setAttribute("transform", `translate(150 ${oben + hoehe / 2})`);
    schrift.textContent = w.text;
    const anl = w.anlass || "Ihren Anlass";
    info.textContent = `Eistorte für ${anl}, etwa ${w.personen} Personen, ${liste.join(", ")}${w.bild === "ja" ? ", mit Bild auf Esspapier" : ""}. Abholung frühestens ${frueh}.`;
    $("[data-torte-titel]", svg).textContent = info.textContent;
    const q = new URLSearchParams({ art: "torte", personen: String(w.personen), bild: w.bild });
    if (w.anlass) q.set("anlass", w.anlass);
    w.sorten.forEach((s) => q.append("sorte", s));
    weiter.href = `anfrage.html?${q}`;
  };
  plus.addEventListener("click", () => { pers.value = Math.min(60, (parseInt(pers.value, 10) || 10) + 2); zeichne(); });
  minus.addEventListener("click", () => { pers.value = Math.max(4, (parseInt(pers.value, 10) || 10) - 2); zeichne(); });
  f.addEventListener("input", zeichne);
  f.addEventListener("change", zeichne);
  f.addEventListener("submit", (e) => { e.preventDefault(); weiter.click(); });
  weiter.addEventListener("click", () => { try { sessionStorage.setItem("dare-schriftzug", werte().text); } catch {} });
  zeichne();
}
