import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import type { Metadata } from "next";
import { AccessMap } from "@/components/AccessMap";
import { mapLinks } from "@/lib/maps";
import { BankDetails } from "@/components/BankDetails";
import { DocumentLink } from "@/components/DocumentList";
import { FaqList } from "@/components/FaqList";
import { Icon } from "@/components/Icon";
import { MawaqitWidget, mawaqitPage } from "@/components/MawaqitWidget";
import { Slider } from "@/components/Slider";
import { Tiles } from "@/components/Tiles";
import { site } from "@/config/site";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getActivities, getDocument, getDomains, getFaq } from "@/lib/content";
import { asset, pageHref } from "@/lib/links";
import { alternates } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return { alternates: alternates(lang as Locale, "") };
}

/** Photos du slider présentes dans public/images/slider/ (slide-1.webp, slide-2.webp…). */
function sliderImages(count: number): (string | null)[] {
  return Array.from({ length: count }, (_, i) => {
    const rel = `images/slider/slide-${i + 1}.webp`;
    return fs.existsSync(path.join(process.cwd(), "public", rel)) ? rel : null;
  });
}

function SectionHead({ kicker, title, id }: { kicker: string; title: string; id: string }) {
  return (
    <div className="section-head">
      <p className="kicker">{kicker}</p>
      <h2 id={id} className="accroche">
        {title}
      </h2>
    </div>
  );
}

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const h = dict.home;
  const links = mapLinks();
  const bulletin = getDocument("bulletin-adhesion");

  return (
    <>
      <h1 className="sr-only">{dict.meta.title}</h1>
      {/* 2. Slider */}
      <Slider locale={locale} dict={dict} images={sliderImages(h.slides.length)} />

      {/* Accès rapides */}
      <nav className="quick-links" aria-label={dict.ui.menu}>
        <div className="container">
          <ul>
            {(
              [
                ["clock", dict.nav.prayer, "mosquee/horaires"],
                ["heart", dict.nav.donate, "nous-soutenir/faire-un-don"],
                ["book", dict.nav.school, "activites/ecole-coranique"],
                ["pin", dict.home.access.title, "contact"],
              ] as const
            ).map(([icon, label, href]) => (
              <li key={href}>
                <Link href={pageHref(locale, href)}>
                  <span className="quick-icon">
                    <Icon name={icon} />
                  </span>
                  <span>{label}</span>
                  <Icon name="arrow" size={16} className="flip-rtl quick-arrow" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* 3. Horaires du jour */}
      <section className="section section-charbon prayer-band" aria-labelledby="h-prayer">
        <div className="container">
          <div className="prayer-band-head">
            <SectionHead kicker={h.prayer.kicker} title={h.prayer.title} id="h-prayer" />
            <a className="btn btn-secondary" href={mawaqitPage(locale)} rel="noopener" target="_blank">
              {dict.ui.monthTimes}
            </a>
          </div>
          <MawaqitWidget locale={locale} title={dict.ui.prayerTitle} />
        </div>
      </section>

      {/* 4. Le centre et sa mission */}
      <section className="section section-light" aria-labelledby="h-mission">
        <div className="container mission">
          <div>
            <SectionHead kicker={h.mission.kicker} title={h.mission.title} id="h-mission" />
            <p className="lead">{h.mission.text}</p>
            <Link className="text-link" href={pageHref(locale, "le-centre/qui-sommes-nous")}>
              {dict.ui.learnMore} <Icon name="arrow" size={16} className="flip-rtl" />
            </Link>
          </div>
          <p className="mission-word" lang="ar" dir="rtl" aria-hidden="true">
            أفنان
          </p>
        </div>
      </section>

      {/* 5. Domaines d'action */}
      <section className="section section-light pt-0" aria-labelledby="h-domains">
        <div className="container">
          <SectionHead kicker={h.domains.kicker} title={h.domains.title} id="h-domains" />
          <Tiles items={getDomains()} locale={locale} />
          <p className="section-action">
            <Link className="btn btn-outline" href={pageHref(locale, "le-centre/domaines-d-action")}>
              {dict.nav.domains}
            </Link>
          </p>
        </div>
      </section>

      {/* 6. Nos activités */}
      <section className="section section-white" aria-labelledby="h-activities">
        <div className="container">
          <SectionHead kicker={h.activities.kicker} title={h.activities.title} id="h-activities" />
          <Tiles items={getActivities()} locale={locale} variant="card" />
          <p className="section-action">
            <Link className="btn btn-outline" href={pageHref(locale, "activites/nos-activites")}>
              {dict.nav.ourActivities}
            </Link>
          </p>
        </div>
      </section>

      {/* 7. École coranique et maqraa */}
      <section className="section section-light" aria-labelledby="h-education">
        <div className="container">
          <SectionHead kicker={h.education.kicker} title={h.education.title} id="h-education" />
          <div className="grid grid-2">
            <article className="card">
              <h3>{dict.nav.school}</h3>
              <p>{h.education.schoolText}</p>
              <Link className="text-link" href={pageHref(locale, "activites/ecole-coranique")}>
                {h.education.cta} <Icon name="arrow" size={16} className="flip-rtl" />
              </Link>
            </article>
            <article className="card">
              <h3>{dict.nav.maqraa}</h3>
              <p>{h.education.maqraaText}</p>
              <Link className="text-link" href={pageHref(locale, "activites/maqraa")}>
                {h.education.cta} <Icon name="arrow" size={16} className="flip-rtl" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* 8. Nous soutenir */}
      <section className="section section-noir" aria-labelledby="h-support">
        <div className="container">
          <SectionHead kicker={h.support.kicker} title={h.support.title} id="h-support" />
          <div className="grid grid-2">
            <article className="card card-dark">
              <h3>{h.support.memberTitle}</h3>
              <p>{h.support.memberText}</p>
              {bulletin ? <DocumentLink doc={bulletin} locale={locale} dict={dict} /> : null}
              <p>
                <Link className="btn btn-primary" href={pageHref(locale, "nous-soutenir/devenir-adherent")}>
                  {dict.nav.membership}
                </Link>
              </p>
            </article>
            <article className="card card-dark">
              <h3>{h.support.donateTitle}</h3>
              <p>{h.support.donateText}</p>
              <BankDetails dict={dict} />
              <p>
                <Link className="btn btn-primary" href={pageHref(locale, "nous-soutenir/faire-un-don")}>
                  {dict.nav.donate}
                </Link>
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 9. Restez informés */}
      <section className="section section-light" aria-labelledby="h-news">
        <div className="container">
          <SectionHead kicker={h.news.kicker} title={h.news.title} id="h-news" />
          <div className="grid grid-2">
            <article className="card social-card">
              <img src={asset("images/qr/whatsapp.png")} alt={dict.ui.scanQr} width={120} height={120} loading="lazy" />
              <div>
                <h3>
                  <Icon name="whatsapp" /> {dict.ui.whatsapp}
                </h3>
                <p>{h.news.whatsappText}</p>
                <a className="btn btn-primary" href={site.whatsappChannel} rel="noopener" target="_blank">
                  {dict.ui.join}
                </a>
              </div>
            </article>
            <article className="card social-card">
              <div>
                <h3>
                  <Icon name="facebook" /> {dict.ui.facebook}
                </h3>
                <p>{h.news.facebookText}</p>
                <a className="btn btn-outline" href={site.facebook} rel="noopener" target="_blank">
                  {dict.ui.follow}
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="section section-white" aria-labelledby="h-faq">
        <div className="container narrow">
          <SectionHead kicker={h.faq.kicker} title={h.faq.title} id="h-faq" />
          <FaqList faq={getFaq()} locale={locale} homeOnly />
          <p className="section-action">
            <Link className="btn btn-outline" href={pageHref(locale, "contact/faq")}>
              {dict.ui.allQuestions}
            </Link>
          </p>
        </div>
      </section>

      {/* 11. Accès */}
      <section className="section section-light" aria-labelledby="h-access">
        <div className="container access">
          <div>
            <SectionHead kicker={h.access.kicker} title={h.access.title} id="h-access" />
            <ul className="info-list">
              <li>
                <Icon name="pin" />
                <span>
                  {site.address.street}, {site.address.postalCode} {site.address.city}
                </span>
              </li>
              <li>
                <Icon name="bus" />
                <span>{h.access.bus}</span>
              </li>
              <li>
                <Icon name="parking" />
                <span>{h.access.parking}</span>
              </li>
            </ul>
            <p className="button-row">
              <a className="btn btn-primary" href={links.google} rel="noopener" target="_blank">
                {dict.ui.openInGoogleMaps}
              </a>
              <a className="btn btn-outline" href={links.waze} rel="noopener" target="_blank">
                {dict.ui.openInWaze}
              </a>
            </p>
          </div>
          <AccessMap title={dict.ui.mapTitle} />
        </div>
      </section>

      {/* 12. Affiliations (le pied de page suit) */}
      <section className="section section-charbon affiliations" aria-labelledby="h-affiliations">
        <div className="container narrow center">
          <h2 id="h-affiliations" className="accroche">
            {h.affiliations.title}
          </h2>
          <p>{h.affiliations.text}</p>
          <p className="button-row center">
            <a className="btn btn-secondary" href={site.affiliations.shoura} rel="noopener" target="_blank">
              shoura.lu
            </a>
            <a className="btn btn-secondary" href={site.affiliations.waqf} rel="noopener" target="_blank">
              waqf.lu
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
