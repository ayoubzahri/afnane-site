// Génère à l'avance un PDF par mois (public/horaires/pdf/horaires-MM.pdf) à partir des fichiers
// public/horaires/MM.json (voir scripts/horaires.mjs). Les PDF sont versionnés : ce script ne tourne
// pas pendant la mise en ligne. Il demande Playwright et son Chromium :
//   npx playwright install chromium   (une seule fois)   puis   npm run horaires:pdf
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { parse } from "yaml";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const site = parse(fs.readFileSync(path.join(root, "src/data/site.yaml"), "utf8"));
const out = path.join(root, "public/horaires/pdf");
fs.mkdirSync(out, { recursive: true });
const url = (p) => pathToFileURL(path.join(root, p)).href;
// Les CSV sont en heure d'hiver (UTC+1) toute l'année : les PDF donnent l'heure légale du Luxembourg,
// heure d'été comprise (du dernier dimanche de mars au samedi précédant le dernier dimanche d'octobre).
const ANNEE = Number(process.env.ANNEE || 2027);
const dernierDimanche = (m) => { const d = new Date(Date.UTC(ANNEE, m, 0)); return d.getUTCDate() - d.getUTCDay(); };
const ete = (m, j) => (m > 3 && m < 10) || (m === 3 && j >= dernierDimanche(3)) || (m === 10 && j < dernierDimanche(10));
const plus1 = (h) => { const [a, b] = h.split(":").map(Number); return `${String((a + 1) % 24).padStart(2, "0")}:${String(b).padStart(2, "0")}`; };
const jumuaMois = (m, d) => {
  const a = ete(m, 1), b = ete(m, d.jours.length);
  if (a === b || d.jumua === d.jumua_ete) return a ? d.jumua_ete : d.jumua;
  const bascule = d.jours.find((j) => ete(m, j.jour) !== a).jour;
  return `${a ? d.jumua_ete : d.jumua}, puis ${a ? d.jumua : d.jumua_ete} à partir du ${bascule}`;
};
const MOIS = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];
const COLS = [["fajr", "Fajr", "الفجر"], ["chourouq", "Chourouq", "الشروق"], ["dhuhr", "Dhuhr", "الظهر"], ["asr", "Asr", "العصر"], ["maghrib", "Maghrib", "المغرب"], ["isha", "Icha", "العشاء"]];

const page = (m, d) => `<!doctype html><html lang="fr"><meta charset="utf-8"><style>
@font-face{font-family:P;src:url(${url("node_modules/@fontsource/poppins/files/poppins-latin-400-normal.woff2")})}
@font-face{font-family:P;font-weight:600;src:url(${url("node_modules/@fontsource/poppins/files/poppins-latin-600-normal.woff2")})}
@font-face{font-family:T;src:url(${url("node_modules/@fontsource/tajawal/files/tajawal-arabic-500-normal.woff2")})}
@page{size:A4;margin:12mm 14mm}
body{margin:0;font:400 9.5pt/1.35 P,sans-serif;color:#0F0E0C}
header{display:flex;align-items:center;gap:14px;padding-bottom:8px;border-bottom:1.2pt solid #B38B51}
header img{height:52px}
h1{margin:0;font:600 17pt/1.15 P}h1 span{color:#865A2C}
header p{margin:2px 0 0;color:#6B6258;font-size:8.5pt}
table{width:100%;border-collapse:collapse;margin-top:8px}
th{padding:4px 0 5px;font:600 8pt/1.2 P;letter-spacing:.06em;text-transform:uppercase;border-bottom:1pt solid #B38B51}
th small{display:block;font:500 9pt/1.3 T;letter-spacing:0;text-transform:none;color:#865A2C}
td{padding:2.6px 0;text-align:center;font-variant-numeric:tabular-nums;border-bottom:.5pt solid #e6dfd2}
td:first-child,th:first-child{text-align:start;padding-inline-start:6px;width:12%}
td.chourouq{color:#6B6258}
tr:nth-child(even) td{background:#F4F1EA}
.pied{display:flex;justify-content:space-between;margin-top:8px;font-size:8.5pt;color:#6B6258}
.pied b{color:#0F0E0C}
</style><body>
<header><img src="${url("public/images/logo.png")}" alt=""><div>
<h1>Horaires de prière <span>· ${MOIS[m - 1]} ${ANNEE}</span></h1>
<p>${site.nom} · ${site.adresse.rue}, ${site.adresse.code_postal} ${site.adresse.ville}</p></div></header>
<table><thead><tr><th>Jour</th>${COLS.map(([, f, a]) => `<th>${f}<small lang="ar">${a}</small></th>`).join("")}</tr></thead>
<tbody>${d.jours.map((j) => `<tr><td>${j.jour}</td>${COLS.map(([c]) => `<td class="${c}">${ete(m, j.jour) ? plus1(j[c]) : j[c]}</td>`).join("")}</tr>`).join("")}</tbody></table>
<div class="pied"><span>Joumou'a (vendredi) : <b>${jumuaMois(m, d)}</b> · Heure légale du Luxembourg</span><span>${site.telephone} · ${site.domaine.replace("https://", "")}</span></div>
</body></html>`;

const browser = await chromium.launch();
const tab = await browser.newPage();
for (let m = 1; m <= 12; m++) {
  const mm = String(m).padStart(2, "0");
  const d = JSON.parse(fs.readFileSync(path.join(root, `public/horaires/${mm}.json`), "utf8"));
  const tmp = path.join(out, `.tmp-${mm}.html`);
  fs.writeFileSync(tmp, page(m, d));
  await tab.goto(pathToFileURL(tmp).href, { waitUntil: "load" });
  await tab.evaluate(() => document.fonts.ready);
  await tab.pdf({ path: path.join(out, `horaires-${mm}.pdf`), format: "A4", printBackground: true, preferCSSPageSize: true });
  fs.rmSync(tmp);
  console.log(`horaires/pdf/horaires-${mm}.pdf`);
}
await browser.close();
