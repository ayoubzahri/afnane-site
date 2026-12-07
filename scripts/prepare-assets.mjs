// Préparation des images avant la compilation (lancé par `npm run build`) :
//  1. Photos du slider : assets/slider/slide-N.(jpg|jpeg|png|webp) → public/images/slider/slide-N.webp
//     (1600 px de large au maximum, WebP qualité 78 ≈ 200 à 300 Ko).
//  2. QR codes : virement SEPA (norme EPC) et chaîne WhatsApp → public/images/qr/.
// Les données viennent de src/config/site.ts.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import QRCode from "qrcode";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const { site } = await import(path.join(root, "src/config/site.ts"));

// 1. Slider
const srcDir = path.join(root, "assets/slider");
const outDir = path.join(root, "public/images/slider");
fs.mkdirSync(outDir, { recursive: true });
for (const file of fs.existsSync(srcDir) ? fs.readdirSync(srcDir) : []) {
  const m = file.match(/^(slide-\d+)\.(jpe?g|png|webp)$/i);
  if (!m) continue;
  const out = path.join(outDir, `${m[1]}.webp`);
  await sharp(path.join(srcDir, file)).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 78 }).toFile(out);
  console.log(`Slider : ${file} → ${path.relative(root, out)} (${Math.round(fs.statSync(out).size / 1024)} Ko)`);
}

// 2. QR codes
const qrDir = path.join(root, "public/images/qr");
fs.mkdirSync(qrDir, { recursive: true });
const qrOptions = { width: 360, margin: 1, errorCorrectionLevel: "M", color: { dark: "#0F0E0C", light: "#FFFFFF" } };

// Format EPC069-12 (QR code de virement SEPA, lu par les applis bancaires)
const { bank } = site;
const epc = ["BCD", "002", "1", "SCT", bank.bic, bank.holder.slice(0, 70), bank.iban.replace(/\s/g, ""), "", "", "", bank.reference.slice(0, 140)].join("\n");
await QRCode.toFile(path.join(qrDir, "virement-sepa.png"), epc, qrOptions);
await QRCode.toFile(path.join(qrDir, "whatsapp.png"), site.whatsappChannel, qrOptions);
console.log("QR codes générés dans public/images/qr/");
