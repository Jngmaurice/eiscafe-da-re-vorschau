/* Eiskarte: markiert in der festen Kategorien-Leiste die gerade sichtbare Kategorie und hält sie im Blick. */
const links = [...document.querySelectorAll(".kat-leiste a")];
const kats = links.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean);
if (kats.length) {
  const setze = (id) => links.forEach((a) => {
    const an = a.hash === "#" + id;
    a.classList.toggle("ist-aktiv", an);
    if (an) { a.setAttribute("aria-current", "true"); a.scrollIntoView({ block: "nearest", inline: "nearest" }); }
    else a.removeAttribute("aria-current");
  });
  const io = new IntersectionObserver((es) => {
    const sichtbar = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
    if (sichtbar) setze(sichtbar.target.id);
  }, { rootMargin: "-140px 0px -60% 0px" });
  kats.forEach((k) => io.observe(k));
}
document.querySelectorAll("[data-drucken]").forEach((b) => b.addEventListener("click", () => print()));
