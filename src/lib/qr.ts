// QR codes en SVG, générés à la compilation (aucune image à mettre à jour) :
// virement SEPA (norme EPC, lu par les applis bancaires) et chaîne WhatsApp.
import QRCode from "qrcode";
import { reglages } from "./data";

const svg = (text: string) =>
  QRCode.toString(text, { type: "svg", margin: 0, errorCorrectionLevel: "M", color: { dark: "#0F0E0C", light: "#FFFFFF" } });

export function sepaQr() {
  const b = reglages().banque;
  const epc = ["BCD", "002", "1", "SCT", b.bic, b.titulaire.slice(0, 70), b.iban.replace(/\s/g, ""), "", "", "", b.reference.slice(0, 140)].join("\n");
  return svg(epc);
}

/** Lien WhatsApp : la chaîne officielle quand son adresse est connue, sinon le numéro du centre. */
export function whatsappLink() {
  const l = reglages().liens;
  return /A-COMPLETER/i.test(l.whatsapp_chaine) ? l.whatsapp_contact : l.whatsapp_chaine;
}
export const whatsappQr = () => svg(whatsappLink());
