// Motif des bandes sombres : étoiles à huit branches (khatam, comme le ۞ des corans) en pavage
// classique étoile-et-croix, tracées en simple contour or. Aucun logo répété, aucune alvéole.
// Écrit public/images/motif-khatam.svg. Usage : node scripts/motif-khatam.mjs
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const T = 96; // côté de la tuile ; étoiles aux coins et au centre (quinconce)
const R = (T * Math.SQRT2) / 4; // pointes diagonales jointives entre étoiles voisines : les vides forment les croix
const f = (n) => n.toFixed(2);
// Contour d'une étoile à 8 branches (deux carrés superposés, le ۞ du rub el-hizb), 16 sommets
const etoile = (cx, cy, r) => {
  const ri = (r * Math.SQRT1_2) / Math.cos(Math.PI / 8);
  const pts = Array.from({ length: 16 }, (_, i) => {
    const a = (Math.PI / 8) * i - Math.PI / 2; // pointes sur les axes et les diagonales
    const rr = i % 2 ? ri : r;
    return `${f(cx + rr * Math.cos(a))},${f(cy + rr * Math.sin(a))}`;
  });
  return `<polygon points="${pts.join(" ")}"/>`;
};
const centres = [[0, 0], [T, 0], [0, T], [T, T], [T / 2, T / 2]];
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${T}" height="${T}" viewBox="0 0 ${T} ${T}">` +
  `<g fill="none" stroke="#EED7AA" stroke-width="1" stroke-linejoin="round">` +
  centres.map(([x, y]) => etoile(x, y, R)).join("") +
  centres.map(([x, y]) => etoile(x, y, R * 0.45)).join("") + // petite étoile au cœur, comme un khatam double
  `</g></svg>\n`;
fs.writeFileSync(path.join(root, "public/images/motif-khatam.svg"), svg);
console.log(`images/motif-khatam.svg : ${T} × ${T}, ${(svg.length / 1024).toFixed(1)} Ko`);
