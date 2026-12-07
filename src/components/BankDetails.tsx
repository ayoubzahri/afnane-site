import { site } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries";
import { asset } from "@/lib/links";
import { CopyButton } from "./CopyButton";

/** IBAN, BIC, référence et QR code de virement SEPA (image générée à la compilation). */
export function BankDetails({ dict }: { dict: Dictionary }) {
  const { bank } = site;
  return (
    <div className="bank">
      <dl className="bank-details">
        <div>
          <dt>{dict.ui.holder}</dt>
          <dd>{bank.holder}</dd>
        </div>
        <div>
          <dt>{dict.ui.iban}</dt>
          <dd className="iban" dir="ltr">
            {bank.iban}
          </dd>
        </div>
        <div>
          <dt>{dict.ui.bic}</dt>
          <dd dir="ltr">{bank.bic}</dd>
        </div>
        <div>
          <dt>{dict.ui.reference}</dt>
          <dd>{bank.reference}</dd>
        </div>
      </dl>
      <div className="bank-actions">
        <CopyButton value={bank.iban} label={dict.ui.copyIban} copiedLabel={dict.ui.copied} />
      </div>
      <figure className="qr">
        <img src={asset("images/qr/virement-sepa.png")} alt={dict.ui.sepaQr} width={180} height={180} loading="lazy" />
        <figcaption>{dict.ui.sepaQr}</figcaption>
      </figure>
    </div>
  );
}
