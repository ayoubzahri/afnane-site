// Animations inspirées de shoura.lu : les blocs montent en fondu quand ils arrivent à l'écran
// (avec un léger décalage entre voisins), les titres de section apparaissent lettre par lettre
// (mot par mot en arabe, pour ne pas casser la liaison des lettres), un bouton « haut de page ».
// Rien ne bouge si le visiteur a demandé moins de mouvement ; sans JavaScript, tout est visible.
const root = document.documentElement;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduce && "IntersectionObserver" in window) {
  root.classList.add("anim");

  // 1. Titres de section : lettre par lettre (mot par mot en arabe)
  const parWord = root.lang === "ar";
  document.querySelectorAll<HTMLElement>(".page-hero h1, .page-body h2").forEach((h) => {
    const text = h.textContent ?? "";
    if (!text.trim() || h.children.length) return;
    h.setAttribute("aria-label", text);
    h.textContent = "";
    let i = 0;
    text.split(/(\s+)/).forEach((mot) => {
      if (/^\s+$/.test(mot)) return h.append(mot);
      const w = document.createElement("span");
      w.className = "split-mot";
      w.setAttribute("aria-hidden", "true");
      const morceaux = parWord ? [mot] : [...mot];
      morceaux.forEach((c) => {
        const s = document.createElement("span");
        s.className = "split";
        s.textContent = c;
        s.style.setProperty("--i", String(i++));
        w.append(s);
      });
      h.append(w);
    });
    h.classList.add("reveal-title");
  });

  // 2. Blocs : montée en fondu, décalée entre éléments voisins
  const cibles = [
    ".domain-grid li",
    ".activity-list li",
    ".accordion details",
    ".page-body > *",
    ".grid > *",
    ".etage2 > div",
    ".affil a",
  ].join(",");
  const blocs = [...document.querySelectorAll<HTMLElement>(cibles)];
  blocs.forEach((el) => {
    const freres = [...(el.parentElement?.children ?? [])].filter((x) => blocs.includes(x as HTMLElement));
    el.style.setProperty("--delai", `${Math.min(freres.indexOf(el), 5) * 110}ms`);
    el.classList.add("reveal");
  });

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );
  // Accueil : blocs marqués .rv (décalage propre à chaque bloc, variable --d)
  document.querySelectorAll(".reveal, .reveal-title, .rv").forEach((el) => io.observe(el));
}

// 3. Bouton « haut de page », comme sur shoura.lu
const haut = document.querySelector<HTMLAnchorElement>(".back-to-top");
if (haut) {
  const maj = () => haut.classList.toggle("is-shown", scrollY > 700);
  addEventListener("scroll", maj, { passive: true });
  maj();
}
