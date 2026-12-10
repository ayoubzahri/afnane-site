// Horaires de prière : convertit les fichiers mensuels data/horaires-csv/MM.csv
// (colonnes Day,Fajr,Shuruk,Duhr,Asr,Maghrib,Isha) en public/horaires/MM.json,
// servis par le site lui-même (aucune dépendance à un service extérieur).
// Les CSV fournis donnent toute l'année l'heure d'hiver (UTC+1, sans heure d'été) : on le note dans le
// JSON (« heure ») et l'affichage ajoute une heure quand le Luxembourg est à l'heure d'été.
// La Joumou'a est toujours à l'heure fixée dans src/data/site.yaml (jumua: "13:00").
// Usage : npm run horaires   (puis npm run horaires:pdf pour régénérer les PDF mensuels)
import fs from "node:fs";
import path from "node:path";
import { parse } from "yaml";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const src = path.join(root, "data/horaires-csv");
const out = path.join(root, "public/horaires");
fs.mkdirSync(out, { recursive: true });
const site = parse(fs.readFileSync(path.join(root, "src/data/site.yaml"), "utf8"));
const jumua = site.jumua ?? "13:00";
const jumua_ete = site.jumua_ete || jumua;
const hhmm = /^\d{1,2}:\d{2}$/;
const cles = ["fajr", "chourouq", "dhuhr", "asr", "maghrib", "isha"];

for (let m = 1; m <= 12; m++) {
  const mm = String(m).padStart(2, "0");
  const file = path.join(src, `${mm}.csv`);
  if (!fs.existsSync(file)) throw new Error(`Fichier manquant : data/horaires-csv/${mm}.csv`);
  const lignes = fs.readFileSync(file, "utf8").trim().split(/\r?\n/).slice(1);
  const jours = lignes.map((l, i) => {
    const [jour, ...h] = l.split(",").map((x) => x.trim());
    if (Number(jour) !== i + 1 || h.length !== 6 || !h.every((x) => hhmm.test(x))) throw new Error(`${mm}.csv, ligne ${i + 2} : « ${l} »`);
    return { jour: i + 1, ...Object.fromEntries(cles.map((c, j) => [c, h[j].padStart(5, "0")])) };
  });
  fs.writeFileSync(path.join(out, `${mm}.json`), JSON.stringify({ mois: m, heure: "UTC+1 (heure d'hiver toute l'année)", jumua, jumua_ete, jours }, null, 1) + "\n");
  console.log(`horaires/${mm}.json : ${jours.length} jours`);
}
