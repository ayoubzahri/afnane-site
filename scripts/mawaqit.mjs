// Lit les horaires publiés par la mosquée sur sa page publique Mawaqit, au moment de la compilation.
// Aucune donnée n'est calculée ni inventée : on reprend le calendrier annuel que Mawaqit met dans la page
// (objet « confData »). Résultat : src/data/generated/mawaqit.json (non versionné).
// Si la page ne répond pas ou change de forme, le fichier indique ok: false et l'accueil affiche
// le widget officiel Mawaqit à la place de l'arc. La compilation ne s'arrête jamais à cause de Mawaqit.
import fs from "node:fs";
import path from "node:path";
import { parse } from "yaml";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const out = path.join(root, "src/data/generated/mawaqit.json");
fs.mkdirSync(path.dirname(out), { recursive: true });
const slug = parse(fs.readFileSync(path.join(root, "src/data/site.yaml"), "utf8")).mawaqit;
const url = `https://mawaqit.net/fr/${slug}`;
const hhmm = /^\d{1,2}:\d{2}$/;

/** Extrait l'objet JSON qui suit « confData = » en comptant les accolades (hors chaînes). */
function extract(html) {
  const m = /confData\s*=\s*\{/.exec(html);
  if (!m) return null;
  let i = m.index + m[0].length - 1, depth = 0, str = null;
  for (let j = i; j < html.length; j++) {
    const c = html[j];
    if (str) { if (c === "\\") j++; else if (c === str) str = null; continue; }
    if (c === '"' || c === "'") str = c;
    else if (c === "{") depth++;
    else if (c === "}" && --depth === 0) return JSON.parse(html.slice(i, j + 1));
  }
  return null;
}

/** Calendrier : 12 mois, chaque jour = [fajr, chourouq, dhuhr, asr, maghrib, isha]. */
function calendar(conf) {
  const cal = conf?.calendar;
  if (!Array.isArray(cal) || cal.length !== 12) return null;
  const months = cal.map((month) =>
    Object.fromEntries(
      Object.entries(month ?? {})
        .filter(([, t]) => Array.isArray(t) && t.length === 6 && t.every((x) => hhmm.test(String(x))))
        .map(([d, t]) => [Number(d), t.map((x) => String(x).padStart(5, "0"))]),
    ),
  );
  const days = months.reduce((n, m) => n + Object.keys(m).length, 0);
  return days >= 360 ? { months, days } : null;
}

let result = { ok: false, source: url };
try {
  const res = await fetch(url, { headers: { "user-agent": "afnane-site (build)" }, signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const conf = extract(await res.text());
  const cal = calendar(conf);
  if (!cal) throw new Error("calendrier introuvable dans la page");
  result = {
    ok: true,
    source: url,
    lu: new Date().toISOString(),
    calendrier: cal.months,
    jumua: typeof conf.jumua === "string" && hhmm.test(conf.jumua) ? conf.jumua : null,
  };
  console.log(`Mawaqit : calendrier lu (${cal.days} jours) depuis ${url}`);
} catch (e) {
  console.warn(`Mawaqit : horaires non lus (${e.message}). L'accueil affichera le widget officiel.`);
}
fs.writeFileSync(out, JSON.stringify(result));
