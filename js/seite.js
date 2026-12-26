/* Gemeinsames Verhalten aller Seiten: Menü, Kopf-CTA, Aktionsleiste, Öffnungsstatus (Europe/Berlin, über Mitternacht,
   Feiertage im Saarland, Ruhetag, Saison/Winterpause, Sonderzeiten), Platzhalter-Schalter, Smooth-Scroll.
   Test-Parameter: ?zeit=2026-12-24T18:30 simuliert eine Uhrzeit, ?demo=1 zeigt markierte Beispielzeiten,
   ?quick schaltet Smooth-Scroll und Story-Animation ab, ?to=<id> springt zu einem Abschnitt. */
import { DATEN, tel, mail } from "./daten.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const params = new URLSearchParams(location.search);
export const ruhig = params.has("quick") || matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("js");
if (params.has("quick")) document.documentElement.classList.add("quick");
const DEMO = params.get("demo") === "1";

/* ---------- Menü (unter 60rem als Vollbild-Ebene) ---------- */
function menue() {
  const knopf = $(".menue-knopf"), nav = $("#nav");
  if (!knopf || !nav) return;
  const mq = matchMedia("(min-width: 60rem)");
  const text = $(".menue-knopf__text", knopf);
  const fokusierbar = () => $$("a[href], button:not([disabled])", nav);
  const setze = (offen) => {
    knopf.setAttribute("aria-expanded", String(offen));
    knopf.setAttribute("aria-label", offen ? "Menü schließen" : "Menü öffnen");
    if (text) text.textContent = offen ? "Schließen" : "Menü";
    nav.classList.toggle("ist-offen", offen);
    nav.inert = !offen && !mq.matches;
    document.body.classList.toggle("menue-offen", offen);
    $$("main, .fuss").forEach((el) => (el.inert = offen));
    if (window.__lenis) offen ? window.__lenis.stop() : window.__lenis.start();
    document.dispatchEvent(new Event("leiste-neu"));
  };
  setze(false);
  mq.addEventListener("change", () => setze(false));
  knopf.addEventListener("click", () => {
    const offen = knopf.getAttribute("aria-expanded") !== "true";
    setze(offen);
    if (offen) fokusierbar()[0]?.focus();
  });
  document.addEventListener("keydown", (e) => {
    if (knopf.getAttribute("aria-expanded") !== "true") return;
    if (e.key === "Escape") { setze(false); knopf.focus(); return; }
    if (e.key === "Tab") {
      const f = [knopf, ...fokusierbar()], i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
  $$("a", nav).forEach((a) => a.addEventListener("click", () => setze(false)));
}

/* ---------- Kopf-CTA und Aktionsleiste ---------- */
function sichtbarkeit() {
  const hero = $("[data-hero-cta]"), kopfCta = $("[data-kopf-cta]"), leiste = $("[data-aktionsleiste]");
  const z = { hero: !!hero, kontakt: 0, fokus: false };
  const setzen = () => {
    if (!leiste) return;
    const weg = z.hero || z.kontakt > 0 || z.fokus || document.body.classList.contains("menue-offen");
    leiste.classList.toggle("ist-weg", weg);
    leiste.inert = weg;
  };
  if (hero) {
    new IntersectionObserver(([e]) => {
      z.hero = e.isIntersecting;
      kopfCta?.classList.toggle("ist-primaer", !e.isIntersecting);
      setzen();
    }, { rootMargin: "-100px 0px 0px 0px" }).observe(hero);
  } else kopfCta?.classList.add("ist-primaer");
  const ziele = $$("[data-fuss], [data-formular], .zettel");
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => (e.target._sicht = e.isIntersecting));
    z.kontakt = ziele.filter((x) => x._sicht).length;
    setzen();
  });
  ziele.forEach((x) => io.observe(x));
  document.addEventListener("focusin", (e) => { if (e.target.matches("input, textarea, select")) { z.fokus = true; setzen(); } });
  document.addEventListener("focusout", () => { z.fokus = false; setzen(); });
  document.addEventListener("leiste-neu", setzen);
  setzen();
}

/* ---------- Zeit (Europe/Berlin) ---------- */
export function jetztBerlin() {
  const s = params.get("zeit");
  if (s && /^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(s)) {
    const [d, t] = s.split("T"), [J, M, T] = d.split("-").map(Number), [h, mi] = t.split(":").map(Number);
    return { J, M, T, min: h * 60 + mi };
  }
  const p = Object.fromEntries(new Intl.DateTimeFormat("de-DE", { timeZone: "Europe/Berlin", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
    .formatToParts(new Date()).map((x) => [x.type, x.value]));
  return { J: +p.year, M: +p.month, T: +p.day, min: (+p.hour % 24) * 60 + +p.minute };
}
const TAG = 864e5;
const zuMin = (s) => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };
const TAGE = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
const KURZ = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
const uhr = (m) => { m = ((m % 1440) + 1440) % 1440; const h = Math.floor(m / 60), mi = m % 60; return mi ? `${h}.${String(mi).padStart(2, "0")}` : `${h}`; };
const iso = (ms) => new Date(ms).toISOString().slice(0, 10);

/* Gesetzliche Feiertage im Saarland (inkl. Fronleichnam, Mariä Himmelfahrt, Allerheiligen) */
const feiertagCache = {};
export function feiertage(J) {
  if (feiertagCache[J]) return feiertagCache[J];
  const a = J % 19, b = Math.floor(J / 100), c = J % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const monat = Math.floor((h + l - 7 * m + 114) / 31), tag = ((h + l - 7 * m + 114) % 31) + 1;
  const ostern = Date.UTC(J, monat - 1, tag), o = (n) => iso(ostern + n * TAG), fest = (M, T) => iso(Date.UTC(J, M - 1, T));
  return (feiertagCache[J] = {
    [fest(1, 1)]: "Neujahr", [o(-2)]: "Karfreitag", [o(1)]: "Ostermontag", [fest(5, 1)]: "Tag der Arbeit", [o(39)]: "Christi Himmelfahrt",
    [o(50)]: "Pfingstmontag", [o(60)]: "Fronleichnam", [fest(8, 15)]: "Mariä Himmelfahrt", [fest(10, 3)]: "Tag der Deutschen Einheit",
    [fest(11, 1)]: "Allerheiligen", [fest(12, 25)]: "1. Weihnachtstag", [fest(12, 26)]: "2. Weihnachtstag",
  });
}
const istFeiertag = (ms) => feiertage(new Date(ms).getUTCFullYear())[iso(ms)];
function inSaison(ms) {
  const s = DATEN.saison; if (!s) return true;
  const t = iso(ms); return t >= s.von && t <= s.bis;
}

export function plan() {
  if (DATEN.zeiten) return { zeiten: DATEN.zeiten, demo: false };
  if (DEMO) return { zeiten: DATEN.demoZeiten, demo: true };
  return null;
}
function intervalle(zeiten, ms) {
  const t = iso(ms), wt = new Date(ms).getUTCDay();
  let liste;
  if (DATEN.sonderzeiten && t in DATEN.sonderzeiten) liste = DATEN.sonderzeiten[t];
  else if (!inSaison(ms)) liste = [];
  else if (wt === DATEN.ruhetag && DATEN.feiertagOffen && istFeiertag(ms)) liste = zeiten[DATEN.feiertagWieTag] || [];
  else liste = zeiten[wt] || [];
  return liste.map(([a, b]) => { const s = zuMin(a); let e = zuMin(b); if (e <= s) e += 1440; return [s, e]; });
}
export function status(zeiten, jetzt = jetztBerlin()) {
  const heute = Date.UTC(jetzt.J, jetzt.M - 1, jetzt.T);
  for (const [s, e] of intervalle(zeiten, heute)) if (jetzt.min >= s && jetzt.min < e) return { offen: true, bis: e };
  for (const [, e] of intervalle(zeiten, heute - TAG)) if (e > 1440 && jetzt.min < e - 1440) return { offen: true, bis: e - 1440 };
  for (let d = 0; d < 200; d++) {
    const tag = heute + d * TAG;
    for (const [s] of intervalle(zeiten, tag)) if (d > 0 || s > jetzt.min) return { offen: false, ab: s, tag: d, wochentag: TAGE[new Date(tag).getUTCDay()], datum: tag };
  }
  return { offen: false };
}
const wann = (st) => (st.tag === 0 ? "heute" : st.tag === 1 ? "morgen" : st.tag < 7 ? `am ${st.wochentag}` : `am ${new Date(st.datum).toLocaleDateString("de-DE", { timeZone: "UTC", day: "numeric", month: "long" })}`);

function statusAnzeigen() {
  const p = plan();
  const lang = $$("[data-status-text]"), kurz = $$("[data-status-kurz]"), punkte = $$("[data-status] .status-punkt");
  const jetzt = jetztBerlin(), heuteMs = Date.UTC(jetzt.J, jetzt.M - 1, jetzt.T), heute = new Date(heuteMs).getUTCDay();
  if (!p) {
    const ruhetag = `${TAGE[DATEN.ruhetag]} Ruhetag`;
    const t = heute === DATEN.ruhetag && !istFeiertag(heuteMs) ? `Heute ${ruhetag}` : "Öffnungszeiten folgen";
    lang.forEach((el) => { el.textContent = t === "Öffnungszeiten folgen" ? `Öffnungszeiten folgen, ${ruhetag}` : `${t}, Öffnungszeiten folgen`; el.dataset.platzhalter = "Öffnungszeiten nicht bestätigt"; });
    kurz.forEach((el) => { el.textContent = t; el.dataset.platzhalter = "Öffnungszeiten nicht bestätigt"; });
  } else {
    const st = status(p.zeiten), demo = p.demo ? "Beispielzeiten: " : "";
    let l, k;
    if (st.offen) { l = `${demo}Jetzt geöffnet bis ${uhr(st.bis)} Uhr`; k = `Geöffnet bis ${uhr(st.bis)} Uhr`; }
    else if (st.ab !== undefined && !inSaison(heuteMs)) { l = `${demo}Winterpause, wir öffnen ${wann(st)} um ${uhr(st.ab)} Uhr`; k = "Winterpause"; }
    else if (st.ab !== undefined) { l = `${demo}Geschlossen, öffnet ${wann(st)} um ${uhr(st.ab)} Uhr`; k = `Öffnet ${wann(st)} ${uhr(st.ab)} Uhr`; }
    else { l = `${demo}Zurzeit geschlossen`; k = "Zurzeit geschlossen"; }
    lang.forEach((el) => { el.textContent = l; if (p.demo) el.dataset.platzhalter = "Beispielzeiten (?demo=1)"; else delete el.dataset.platzhalter; });
    kurz.forEach((el) => { el.textContent = k; if (p.demo) el.dataset.platzhalter = "Beispielzeiten (?demo=1)"; else delete el.dataset.platzhalter; });
    punkte.forEach((el) => el.classList.toggle("ist-offen", !!st.offen));
  }
  // Wochenliste mit Heute-Markierung
  $$("[data-zeiten-liste]").forEach((ul) => {
    ul.textContent = "";
    [1, 2, 3, 4, 5, 6, 0].forEach((d) => {
      const li = document.createElement("li");
      const z = p ? p.zeiten[d] || [] : null;
      const wert = d === DATEN.ruhetag ? "Ruhetag" : z === null ? "folgt" : z.length ? z.map(([a, b]) => `${uhr(zuMin(a))}–${uhr(zuMin(b))} Uhr`).join(", ") : "geschlossen";
      li.innerHTML = `<span>${TAGE[d]}</span><span>${wert}</span>`;
      if (z === null && d !== DATEN.ruhetag) li.lastChild.dataset.platzhalter = "Öffnungszeiten nicht bestätigt";
      if (d === heute) { li.classList.add("ist-heute"); li.setAttribute("aria-current", "date"); }
      ul.append(li);
    });
    const h = document.createElement("li"); h.className = "zeiten__hinweis";
    h.textContent = p?.demo ? "Beispielzeiten, nicht bestätigt." : DATEN.feiertagOffen ? "An Feiertagen auch montags geöffnet." : "";
    if (p?.demo) ul.dataset.platzhalter = "Beispielzeiten (?demo=1)";
    if (h.textContent) ul.append(h);
  });
}

/* ---------- Platzhalter-Schalter ---------- */
function platzhalter() {
  $$("[data-platzhalter-schalter]").forEach((b) => b.addEventListener("click", () => {
    const an = document.body.classList.toggle("zeige-platzhalter");
    b.setAttribute("aria-pressed", String(an));
    b.textContent = an ? `Platzhalter ausblenden (${$$("[data-platzhalter]").length})` : "Platzhalter zeigen";
  }));
}

/* ---------- Smooth-Scroll (Lenis an GSAP gekoppelt) und ?to= ---------- */
function weich() {
  if (ruhig || !window.Lenis) return;
  const lenis = new window.Lenis({ anchors: { offset: -100 }, autoRaf: !window.gsap });
  window.__lenis = lenis;
  if (window.gsap) {
    lenis.on("scroll", () => window.ScrollTrigger?.update());
    window.gsap.ticker.add((t) => lenis.raf(t * 1000));
    window.gsap.ticker.lagSmoothing(0);
  }
}
function springe() {
  const id = params.get("to") || decodeURIComponent(location.hash.slice(1)); if (!id) return;
  const ziel = document.getElementById(id); if (!ziel) return;
  requestAnimationFrame(() => {
    ziel.scrollIntoView({ behavior: "instant", block: "start" });
    window.__lenis?.scrollTo(window.scrollY, { immediate: true, force: true });
  });
}

menue(); sichtbarkeit(); statusAnzeigen(); platzhalter();
if (document.readyState === "complete") { weich(); springe(); } else addEventListener("load", () => { weich(); springe(); });
export { tel, mail };
