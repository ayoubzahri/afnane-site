// Affiche la taille du site compilé (budget : 1 Go chez LWS).
import fs from "node:fs";
import path from "node:path";

const out = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../dist");
if (!fs.existsSync(out)) process.exit(0);
let total = 0;
let files = 0;
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else {
      total += fs.statSync(p).size;
      files++;
    }
  }
};
walk(out);
const mo = (total / 1024 / 1024).toFixed(1);
console.log(`\nTaille du site : ${mo} Mo (${files} fichiers) — ${((total / 1024 ** 3) * 100).toFixed(2)} % du budget de 1 Go`);
if (process.env.GITHUB_STEP_SUMMARY) {
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### Taille du site\n\n${mo} Mo, ${files} fichiers (budget LWS : 1 Go)\n`);
}
