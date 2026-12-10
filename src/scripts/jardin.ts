// Jardin enluminé : les branches poussent quand leur section entre à l'écran, la lumière du
// moucharabieh suit l'heure de Differdange et s'arrête hors de l'écran (économie de batterie).
const root = document.documentElement;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Angle de l'ombre : rasante le matin, presque droite vers Dhuhr, longue au Maghrib.
try {
  const h = Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Luxembourg", hour: "numeric", hourCycle: "h23" }).format(new Date()));
  root.style.setProperty("--ombre-angle", `${Math.max(-38, Math.min(38, (h - 12.5) * 6)).toFixed(1)}deg`);
} catch {}

if ("IntersectionObserver" in window) {
  const pousse = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("pousse"); pousse.unobserve(e.target); }
  }, { rootMargin: "0px 0px -15% 0px" });
  if (!reduce) document.querySelectorAll("[data-pousse]").forEach((el) => pousse.observe(el));
  const veille = new IntersectionObserver((entries) => {
    for (const e of entries) e.target.classList.toggle("dort", !e.isIntersecting);
  });
  document.querySelectorAll("[data-lumiere]").forEach((el) => veille.observe(el));
}
export {};
