// Génère une fois les QR codes (à relancer seulement si l'IBAN ou le lien WhatsApp change) :
//   npm run qr
// - public/images/qr/virement-sepa.png : QR code de virement SEPA (norme EPC), lu par les applis bancaires
// - public/images/qr/whatsapp.png : lien de la chaîne WhatsApp
// Les données viennent de src/data/site.yaml.
import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import QRCode from "qrcode";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const site = YAML.parse(fs.readFileSync(path.join(root, "src/data/site.yaml"), "utf8"));
const out = path.join(root, "public/images/qr");
fs.mkdirSync(out, { recursive: true });
const opts = { width: 360, margin: 1, errorCorrectionLevel: "M", color: { dark: "#0F0E0C", light: "#FFFFFF" } };

const b = site.banque;
const epc = ["BCD", "002", "1", "SCT", b.bic, b.titulaire.slice(0, 70), b.iban.replace(/\s/g, ""), "", "", "", b.reference.slice(0, 140)].join("\n");
await QRCode.toFile(path.join(out, "virement-sepa.png"), epc, opts);
await QRCode.toFile(path.join(out, "whatsapp.png"), site.liens.whatsapp_chaine, opts);
console.log("QR codes générés dans public/images/qr/");
