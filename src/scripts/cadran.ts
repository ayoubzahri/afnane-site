// Arc du cadran des prières : place les prières et le soleil à l'heure de Differdange,
// à partir du calendrier Mawaqit écrit dans la page à la compilation. Aucun calcul d'horaire :
// on lit seulement la ligne du jour. Mise à jour toutes les 30 secondes.
const box = document.querySelector<HTMLElement>("[data-cadran]");
if (box) {
  const cal: Record<string, string[]>[] = JSON.parse(box.querySelector("[data-calendrier]")?.textContent || "[]");
  const lib: { dans: string; demain: string; prieres: string[]; h: string; min: string } = JSON.parse(box.querySelector("[data-libelles]")?.textContent || "{}");
  const svg = box.querySelector<SVGSVGElement>("[data-arc]")!;
  const intl = box.dataset.intl || "fr-FR";
  const rtl = box.dataset.dir === "rtl";
  const btn = box.querySelector<HTMLButtonElement>("[data-chiffres]");
  const ORIENT = "٠١٢٣٤٥٦٧٨٩";
  let orient = false;
  try { orient = !!btn && localStorage.getItem("afnane-chiffres") === "orientaux"; } catch {}
  const chiffres = (s: string) => (orient ? s.replace(/\d/g, (d) => ORIENT[+d]) : s);
  const min = (h: string) => { const [a, b] = h.split(":"); return +a * 60 + +b; };
  const TZ = "Europe/Luxembourg";
  const ici = () => {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: TZ, year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    return { y: +p.year, m: +p.month, d: +p.day, t: +p.hour * 60 + +p.minute };
  };
  const jour = (y: number, m: number, d: number) => {
    const dt = new Date(Date.UTC(y, m - 1, d));
    return cal[dt.getUTCMonth()]?.[String(dt.getUTCDate())] ?? null;
  };
  const duree = (n: number) => {
    const h = Math.floor(n / 60), m = n % 60;
    return chiffres(h ? `${h} ${lib.h} ${String(m).padStart(2, "0")}` : `${m} ${lib.min}`);
  };
  const NS = "http://www.w3.org/2000/svg";
  const el = (tag: string, attrs: Record<string, string | number>, text?: string) => {
    const e = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
    if (text) e.textContent = text;
    return e;
  };

  function dessine() {
    const n = ici();
    const auj = jour(n.y, n.m, n.d);
    if (!auj) return;
    const t = auj.map(min);
    // Prochaine prière (Chourouq n'est pas une prière)
    let iProchaine = [0, 2, 3, 4, 5].find((i) => t[i] > n.t) ?? -1;
    const demain = iProchaine < 0;
    let reste: number;
    if (demain) {
      const dem = jour(n.y, n.m, n.d + 1) ?? auj;
      iProchaine = 0;
      reste = 1440 - n.t + min(dem[0]);
    } else reste = t[iProchaine] - n.t;

    // Arc : Fajr à une extrémité, 'Isha à l'autre ; en arabe la journée se lit de droite à gauche
    const cx = 400, cy = 400, R = 320, sens = rtl ? -1 : 1;
    const t0 = t[0], t1 = t[5];
    const ang = (x: number) => Math.PI * (1 - (Math.min(Math.max(x, t0), t1) - t0) / (t1 - t0));
    const pt = (x: number, r = R) => [cx + sens * r * Math.cos(ang(x)), cy - r * Math.sin(ang(x))];
    const f = (v: number) => v.toFixed(1);
    svg.replaceChildren();
    const sweep = rtl ? 0 : 1;
    svg.append(el("path", { class: "fond-arc", d: `M${f(cx - sens * R)} ${cy}A${R} ${R} 0 0 ${sweep} ${f(cx + sens * R)} ${cy}`, fill: "none", "stroke-width": 2 }));
    if (n.t > t0) {
      const [x, y] = pt(n.t);
      svg.append(el("path", { class: "parcouru", d: `M${f(cx - sens * R)} ${cy}A${R} ${R} 0 0 ${sweep} ${f(x)} ${f(y)}`, fill: "none", "stroke-width": 4, "stroke-linecap": "round" }));
    }
    // Horizon : passe par le lever (Chourouq) et le coucher (Maghrib)
    const [hx1, hy1] = pt(t[1]), [hx2, hy2] = pt(t[4]);
    const dx = hx2 - hx1, dy = hy2 - hy1, L = Math.hypot(dx, dy) || 1, ext = 70;
    svg.append(el("path", { class: "horizon", d: `M${f(hx1 - (dx / L) * ext)} ${f(hy1 - (dy / L) * ext)}L${f(hx2 + (dx / L) * ext)} ${f(hy2 + (dy / L) * ext)}`, "stroke-dasharray": "2 7", "stroke-width": 1.5 }));
    t.forEach((x, i) => {
      const [px, py] = pt(x);
      const prochain = i === iProchaine && !demain;
      if (i === 1) {
        const [ax, ay] = pt(x, R - 12), [bx, by] = pt(x, R + 12);
        svg.append(el("path", { class: "trait", d: `M${f(ax)} ${f(ay)}L${f(bx)} ${f(by)}` }));
      } else {
        if (prochain) svg.append(el("circle", { class: "halo", cx: f(px), cy: f(py), r: 22 }));
        svg.append(el("circle", { class: `point${prochain ? " prochain" : x <= n.t ? " passe" : ""}`, cx: f(px), cy: f(py), r: prochain ? 10 : 7 }));
      }
      const [lx, ly] = pt(x, R + 46);
      const anchor = Math.abs(lx - cx) < 60 ? "middle" : lx < cx ? "end" : "start";
      const haut = ly < cy - R * 0.6; // étiquettes du haut de l'arc : nom au-dessus de l'heure
      svg.append(el("text", { class: `nom${prochain ? " prochain" : ""}`, x: f(lx), y: f(haut ? ly - 14 : ly - 4), "text-anchor": anchor }, lib.prieres[i]));
      svg.append(el("text", { class: `heure${prochain ? " prochain" : ""}`, x: f(lx), y: f(haut ? ly + 12 : ly + 22), "text-anchor": anchor }, chiffres(auj[i])));
    });
    if (n.t >= t0 && n.t <= t1) {
      const [sx, sy] = pt(n.t);
      svg.append(el("circle", { class: "soleil-halo", cx: f(sx), cy: f(sy), r: 26 }));
      svg.append(el("circle", { class: "soleil", cx: f(sx), cy: f(sy), r: 13 }));
    }

    // Texte : prochaine prière, compte à rebours, frise des heures
    const nom = box!.querySelector("[data-prochaine-nom]");
    if (nom) nom.textContent = lib.prieres[iProchaine];
    const dans = box!.querySelector("[data-dans]");
    if (dans) dans.textContent = `${demain ? lib.demain + " · " : ""}${lib.dans} ${duree(reste)}`;
    box!.querySelectorAll<HTMLElement>("[data-frise] li").forEach((li, i) => {
      li.classList.toggle("prochaine", i === iProchaine);
      const h = li.querySelector("[data-heure]");
      if (h) { h.textContent = chiffres(auj[i]); h.setAttribute("datetime", auj[i]); }
    });
    if (demain) {
      const dem = jour(n.y, n.m, n.d + 1);
      const h = box!.querySelector<HTMLElement>('[data-frise] li[data-i="0"] [data-heure]');
      if (h && dem) h.textContent = chiffres(dem[0]);
    }
  }

  function ciel() {
    const d = new Date();
    const nu = orient ? "arab" : "latn";
    const opt = { day: "numeric", month: "long", year: "numeric", timeZone: TZ } as const;
    const set = (sel: string, v: string) => { const e = box!.querySelector(sel); if (e) e.textContent = v; };
    try {
      set("[data-hijri]", new Intl.DateTimeFormat(`${intl}-u-ca-islamic-umalqura-nu-${nu}`, opt).format(d));
      set("[data-hijri-ar]", new Intl.DateTimeFormat("ar-u-ca-islamic-umalqura-nu-latn", opt).format(d));
      set("[data-greg]", new Intl.DateTimeFormat(`${intl}-u-nu-${nu}`, { weekday: "long", ...opt }).format(d));
    } catch {}
    // Phase de la lune (nouvelle lune de référence : 6 janvier 2000, 18 h 14 UTC)
    const S = 29.530588853;
    const age = ((((d.getTime() - Date.UTC(2000, 0, 6, 18, 14)) / 864e5) % S) + S) % S;
    const ill = (1 - Math.cos((2 * Math.PI * age) / S)) / 2, croissante = age < S / 2;
    const r = 28, c = 32, rx = Math.abs(1 - 2 * ill) * r;
    const s1 = croissante ? 1 : 0, s2 = croissante ? (ill > 0.5 ? 1 : 0) : ill > 0.5 ? 0 : 1;
    const lune = box!.querySelector("[data-lune]");
    lune?.querySelector(".eclaire")?.remove();
    lune?.append(el("path", { class: "eclaire", d: `M${c} ${c - r}A${r} ${r} 0 0 ${s1} ${c} ${c + r}A${rx.toFixed(2)} ${r} 0 0 ${s2} ${c} ${c - r}Z` }));
    const txt = box!.querySelector<HTMLElement>("[data-lune-txt]");
    if (txt) txt.textContent = (txt.dataset.modele || "").replace("{p}", chiffres(String(Math.round(ill * 100))));
  }

  btn?.addEventListener("click", () => {
    orient = !orient;
    btn.setAttribute("aria-pressed", String(orient));
    btn.textContent = orient ? btn.dataset.on! : btn.dataset.off!;
    try { localStorage.setItem("afnane-chiffres", orient ? "orientaux" : "latins"); } catch {}
    dessine();
    ciel();
  });
  if (btn && orient) { btn.setAttribute("aria-pressed", "true"); btn.textContent = btn.dataset.on!; }
  dessine();
  ciel();
  setInterval(dessine, 30000);
}
export {};
