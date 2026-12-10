// Copie les polices (woff2) depuis @fontsource vers src/styles/fonts/ et génère
// src/styles/fonts.css. Les fichiers générés sont versionnés dans le dépôt :
// aucune requête vers Google Fonts, aucun service extérieur.
// À relancer seulement pour changer de version : `node scripts/sync-fonts.mjs`.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const outDir = path.join(root, "src/styles/fonts");
fs.mkdirSync(outDir, { recursive: true });

// Charte « jardin enluminé » : serif humaniste pour le latin, naskh pour l'arabe, Amiri Quran pour le Coran.
const families = [
  { pkg: "cormorant-garamond", subsets: ["latin", "latin-ext"], files: ["500", "600", "500-italic"] },
  { pkg: "source-serif-4", subsets: ["latin", "latin-ext"], files: ["400", "600", "400-italic"] },
  { pkg: "noto-naskh-arabic", subsets: ["arabic"], files: ["400", "600"] },
  { pkg: "amiri-quran", subsets: ["arabic"], files: ["400"] },
];

let css = "/* Généré par scripts/sync-fonts.mjs — ne pas modifier à la main. */\n";
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });
for (const { pkg, subsets, files } of families) {
  const dir = path.join(root, "node_modules/@fontsource", pkg);
  const cssFiles = fs.readdirSync(dir).filter((f) => files.includes(f.replace(/\.css$/, ""))).sort();
  for (const file of cssFiles) {
    const blocks = fs.readFileSync(path.join(dir, file), "utf8").split("/* ").slice(1);
    for (const block of blocks) {
      const name = block.slice(0, block.indexOf(" */"));
      if (!subsets.some((s) => name.startsWith(`${pkg}-${s}-`) && /^\d/.test(name.slice(`${pkg}-${s}-`.length)))) continue;
      const woff2 = `${name}.woff2`;
      fs.copyFileSync(path.join(dir, "files", woff2), path.join(outDir, woff2));
      const body = block
        .slice(block.indexOf("@font-face"))
        .replace(/src: [^;]+;/, `src: url(./fonts/${woff2}) format('woff2');`)
        .trim();
      css += `\n/* ${name} */\n${body}\n`;
    }
  }
}
fs.writeFileSync(path.join(root, "src/styles/fonts.css"), css);
console.log("Polices copiées :", fs.readdirSync(outDir).length, "fichiers");
