import Link from "next/link";
import { legalNav } from "@/config/navigation";
import { site } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { asset, pageHref } from "@/lib/links";
import { Icon } from "./Icon";
import { ZelligeBand } from "./Ornament";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className="site-footer">
      <ZelligeBand />
      <div className="container footer-grid">
        <div>
          <img src={asset("images/logo-sombre.png")} alt="" width={70} height={84} className="footer-logo" />
          <p className="muted">{dict.ui.footerTagline}</p>
        </div>
        <div>
          <h2 className="footer-title">{dict.nav.contact}</h2>
          <p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <address className="muted">
            {site.address.street}
            <br />
            {site.address.postalCode} {site.address.city}, {site.address.country}
          </address>
          <ul className="social">
            <li>
              <a href={site.whatsappChannel} rel="noopener" target="_blank">
                <Icon name="whatsapp" size={18} /> {dict.ui.whatsapp}
              </a>
            </li>
            <li>
              <a href={site.facebook} rel="noopener" target="_blank">
                <Icon name="facebook" size={18} /> {dict.ui.facebook}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="footer-title">{dict.home.affiliations.title}</h2>
          <div className="affiliation-logos">
            {/* Logos à remplacer par les fichiers officiels, après accord de la Shoura et de la Fondation Waqf */}
            <a href={site.affiliations.shoura} rel="noopener" target="_blank" className="affiliation-badge">
              Shoura
            </a>
            <a href={site.affiliations.waqf} rel="noopener" target="_blank" className="affiliation-badge">
              Fondation Waqf
            </a>
          </div>
          <p className="muted small">{dict.ui.memberOf}</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <p className="small muted">
          © {new Date().getFullYear()} {site.name} ASBL. {dict.ui.allRights}
        </p>
        <ul className="legal-links">
          {legalNav.map((item) => (
            <li key={item.key}>
              <Link href={pageHref(locale, item.path)}>{dict.nav[item.key]}</Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
