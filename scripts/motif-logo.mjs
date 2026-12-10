// Motif des bandes sombres : l'emblème officiel du centre répété en nid d'abeilles
// (cellules hexagonales, une sur deux décalée). Écrit public/images/motif-logo.svg.
// Usage : node scripts/motif-logo.mjs (après un changement de src/components/jardin/embleme.ts)
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const src = fs.readFileSync(path.join(root, "src/components/jardin/embleme.ts"), "utf8");
const viewBox = /viewBox: "([^"]+)"/.exec(src)[1];
const pieces = [...src.matchAll(/"(M[^"]+)"/g)].map((m) => m[1]);
const R = 60; // rayon de l'hexagone (pointe en haut)
const W = Math.sqrt(3) * R; // largeur d'une cellule
const H = 3 * R; // hauteur du motif (deux rangées)
const hex = (cx, cy) => Array.from({ length: 6 }, (_, i) => { const a = (Math.PI / 3) * i - Math.PI / 2; return `${(cx + R * Math.cos(a)).toFixed(1)},${(cy + R * Math.sin(a)).toFixed(1)}`; }).join(" ");
const [, , vw, vh] = viewBox.split(" ").map(Number);
const eh = R * 0.95, ew = (eh * vw) / vh; // emblème dans la cellule
const logo = (cx, cy) => `<use href="#e" x="${(cx - ew / 2).toFixed(1)}" y="${(cy - eh / 2).toFixed(1)}" width="${ew.toFixed(1)}" height="${eh.toFixed(1)}"/>`;
const centres = [[W / 2, R], [0, 2.5 * R], [W, 2.5 * R], [0, -0.5 * R], [W, -0.5 * R], [W / 2, 4 * R]];
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W.toFixed(1)}" height="${H}" viewBox="0 0 ${W.toFixed(1)} ${H}">` +
  `<defs><symbol id="e" viewBox="${viewBox}">${pieces.map((d) => `<path d="${d}"/>`).join("")}</symbol></defs>` +
  `<g fill="none" stroke="#EED7AA" stroke-width="1">${centres.map(([x, y]) => `<polygon points="${hex(x, y)}"/>`).join("")}</g>` +
  `<g fill="#EED7AA">${centres.map(([x, y]) => logo(x, y)).join("")}</g></svg>\n`;
fs.writeFileSync(path.join(root, "public/images/motif-logo.svg"), svg);
console.log(`images/motif-logo.svg : ${W.toFixed(1)} × ${H}, ${(svg.length / 1024).toFixed(1)} Ko`);
