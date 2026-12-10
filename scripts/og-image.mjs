// Image de partage (Open Graph / réseaux sociaux) : 1200 × 630, logo officiel sur noir,
// nid d'abeilles de l'emblème en fond. Écrit public/images/partage-afnane.jpg.
// Usage : NODE_PATH=$(npm root -g) node scripts/og-image.mjs (Playwright requis)
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const url = (f) => "file://" + path.join(root, f);
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:P;font-weight:600;src:url(${url("node_modules/@fontsource/poppins/files/poppins-latin-600-normal.woff2")})}
@font-face{font-family:P;font-weight:400;src:url(${url("node_modules/@fontsource/poppins/files/poppins-latin-400-normal.woff2")})}
@font-face{font-family:T;src:url(${url("node_modules/@fontsource/tajawal/files/tajawal-arabic-500-normal.woff2")})}
html,body{margin:0;width:1200px;height:630px;background:#0F0E0C;overflow:hidden}
.fond{position:absolute;inset:0;background:url(${url("public/images/motif-logo.svg")}) 0 0/104px 180px;opacity:.07}
.cadre{position:absolute;inset:22px;border:1px solid rgba(179,139,81,.45)}
.in{position:absolute;inset:0;display:flex;align-items:center;gap:72px;padding:0 96px}
img{height:400px;width:auto}
h1{margin:0 0 18px;font:600 54px/1.12 P,sans-serif;color:#FAEBC6;letter-spacing:-.01em}
.ar{margin:0 0 26px;font:500 40px/1.4 T,sans-serif;color:#D4B06F}
p{margin:0;font:400 26px/1.4 P,sans-serif;color:#A39A8F}
.filet{width:80px;height:2px;background:#B38B51;margin:0 0 26px}
</style></head><body><div class="fond"></div><div class="cadre"></div><div class="in">
<img src="${url("public/images/logo-sombre.png")}" alt="">
<div><h1>Centre islamique<br>et culturel Afnane</h1><p class="ar" dir="rtl" lang="ar">المركز الإسلامي والثقافي أفنان</p><div class="filet"></div><p>Mosquée · Differdange · Luxembourg</p></div>
</div></body></html>`;
const tmp = path.join(root, "node_modules/.og-image.html");
fs.writeFileSync(tmp, html);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto("file://" + tmp);
await p.waitForTimeout(400);
await p.screenshot({ path: path.join(root, "public/images/partage-afnane.jpg"), type: "jpeg", quality: 88 });
await b.close();
fs.unlinkSync(tmp);
console.log("images/partage-afnane.jpg");
