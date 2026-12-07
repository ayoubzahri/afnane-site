// Copie les polices (woff2) depuis @fontsource vers src/styles/fonts/ et génère
// src/styles/fonts.css. Les fichiers générés sont versionnés dans le dépôt :
// aucune requête vers Google Fonts, aucun service extérieur.
// À relancer seulement pour changer de version : `node scripts/sync-fonts.mjs`.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const outDir = path.join(root, "src/styles/fonts");
fs.mkdirSync(outDir, { recursive: true });

const families = [
  { pkg: "poppins", subsets: ["latin", "latin-ext"] },
  { pkg: "tajawal", subsets: ["arabic", "latin"] },
  // Titres latins (serif). Seules les graisses utilisées sont copiées.
  { pkg: "newsreader", subsets: ["latin", "latin-ext"], files: ["400.css", "500.css", "400-italic.css"] },
];

let css = "/* Généré par scripts/sync-fonts.mjs — ne pas modifier à la main. */\n";
for (const { pkg, subsets, files } of families) {
  const dir = path.join(root, "node_modules/@fontsource", pkg);
  const cssFiles = fs.readdirSync(dir).filter((f) => /^\d{3}(-italic)?\.css$/.test(f) && (!files || files.includes(f))).sort();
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
