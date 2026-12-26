/* Signature: „So entsteht Ihr Becher“. Feste Bühne mit der Waffel aus dem Logo; je Schritt kommen Kugeln, Soße,
   Sahne und am Ende die Krone dazu, dazu ein einmaliger Konfetti-Stoß.
   GSAP nur in gsap.matchMedia(); bei reduzierter Bewegung, ?quick oder ohne GSAP ist der Becher fertig zu sehen. */
import { ruhig } from "./seite.js";

const story = document.querySelector(".story");
const start = () => {
  if (!story) return;
  const gsap = window.gsap, ST = window.ScrollTrigger;
  if (ruhig || !gsap || !ST) { story.classList.add("ist-statisch"); return; }
  gsap.registerPlugin(ST);
  const teil = (n) => story.querySelectorAll(`[data-teil="${n}"]`);
  const PLAN = [["waffel", "k1"], ["k2", "k3"], ["sosse", "sahne"], ["krone", "konfetti"]];
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.set(story.querySelectorAll("[data-teil]"), { opacity: 0, y: -60, transformOrigin: "50% 100%" });
    gsap.set(teil("waffel"), { y: 30 });
    gsap.set(teil("konfetti"), { y: 0, scale: 0.2, transformOrigin: "50% 40%" });
    gsap.set(teil("sosse"), { y: 0 });
    const zeige = (i) => {
      PLAN.forEach((namen, k) => namen.forEach((n) => {
        const an = k <= i, el = teil(n);
        if (n === "konfetti") gsap.to(el, { opacity: an ? 1 : 0, scale: an ? 1 : 0.2, duration: an ? 0.9 : 0.3, ease: "expo.out", overwrite: true });
        else if (n === "sosse") gsap.to(el, { opacity: an ? 1 : 0, duration: 0.5, overwrite: true });
        else gsap.to(el, { opacity: an ? 1 : 0, y: an ? 0 : -60, duration: an ? 0.6 : 0.3, ease: an ? "back.out(2)" : "power2.in", overwrite: true, delay: an && namen.indexOf(n) ? 0.12 : 0 });
      }));
    };
    const schritte = story.querySelectorAll(".schritt");
    schritte.forEach((s, i) => ST.create({ trigger: s, start: "top 70%", end: "bottom 30%", onEnter: () => zeige(i), onEnterBack: () => zeige(i), onLeaveBack: () => zeige(i - 1) }));
    // Nach dem ersten Layout freigeben (Lenis, Schriften)
    requestAnimationFrame(() => ST.refresh());
    return () => gsap.set(story.querySelectorAll("[data-teil]"), { clearProps: "all" });
  });
};
if (document.readyState === "complete") document.fonts.ready.then(start);
else addEventListener("load", () => document.fonts.ready.then(start));
