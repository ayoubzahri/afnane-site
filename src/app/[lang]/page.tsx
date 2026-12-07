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
import { Khatam, ZelligeBand, ZelligePattern } from "@/components/Ornament";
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
      <p className="kicker">
        <Khatam size={12} />
        {kicker}
      </p>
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

      {/* 3. Horaires du jour */}
      <section className="section section-light prayer" aria-labelledby="h-prayer">
        <div className="container split split-prayer">
          <div className="split-aside">
            <SectionHead kicker={h.prayer.kicker} title={h.prayer.title} id="h-prayer" />
            <p className="muted">
              {site.address.street}, {site.address.city}
            </p>
            <a className="text-link" href={mawaqitPage(locale)} rel="noopener" target="_blank">
              {dict.ui.monthTimes} <Icon name="arrow" size={16} className="flip-rtl" />
            </a>
          </div>
          <div className="prayer-frame">
            <MawaqitWidget locale={locale} title={dict.ui.prayerTitle} />
          </div>
        </div>
      </section>

      {/* 4. Le centre et sa mission */}
      <section className="section section-white mission" aria-labelledby="h-mission">
        <div className="container split">
          <div className="split-aside">
            <SectionHead kicker={h.mission.kicker} title={h.mission.title} id="h-mission" />
          </div>
          <div>
            <p className="statement">{h.mission.text}</p>
            <Link className="text-link" href={pageHref(locale, "le-centre/qui-sommes-nous")}>
              {dict.ui.learnMore} <Icon name="arrow" size={16} className="flip-rtl" />
            </Link>
          </div>
        </div>

        {/* 5. Domaines d'action */}
        <div className="container domains" aria-labelledby="h-domains" role="region">
          <div className="head-row">
            <SectionHead kicker={h.domains.kicker} title={h.domains.title} id="h-domains" />
            <Link className="text-link" href={pageHref(locale, "le-centre/domaines-d-action")}>
              {dict.nav.domains} <Icon name="arrow" size={16} className="flip-rtl" />
            </Link>
          </div>
          <Tiles items={getDomains()} locale={locale} />
        </div>
      </section>

      {/* 6. Nos activités */}
      <section className="section section-light" aria-labelledby="h-activities">
        <div className="container">
          <div className="head-row">
            <SectionHead kicker={h.activities.kicker} title={h.activities.title} id="h-activities" />
            <Link className="text-link" href={pageHref(locale, "activites/nos-activites")}>
              {dict.nav.ourActivities} <Icon name="arrow" size={16} className="flip-rtl" />
            </Link>
          </div>
          <Tiles items={getActivities()} locale={locale} variant="card" />
        </div>
      </section>

      {/* 7. École coranique et maqraa */}
      <section className="section section-light pt-0" aria-labelledby="h-education">
        <div className="container">
          <SectionHead kicker={h.education.kicker} title={h.education.title} id="h-education" />
          <div className="arches">
            <Link className="arch-card" href={pageHref(locale, "activites/ecole-coranique")}>
              <span className="arch-top" aria-hidden="true">
                <ZelligePattern tile={40} />
              </span>
              <span className="arch-body">
                <span className="arch-title">{dict.nav.school}</span>
                <span className="arch-text">{h.education.schoolText}</span>
                <span className="text-link">
                  {h.education.cta} <Icon name="arrow" size={16} className="flip-rtl" />
                </span>
              </span>
            </Link>
            <Link className="arch-card" href={pageHref(locale, "activites/maqraa")}>
              <span className="arch-top" aria-hidden="true">
                <ZelligePattern tile={40} />
              </span>
              <span className="arch-body">
                <span className="arch-title">{dict.nav.maqraa}</span>
                <span className="arch-text">{h.education.maqraaText}</span>
                <span className="text-link">
                  {h.education.cta} <Icon name="arrow" size={16} className="flip-rtl" />
                </span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Nous soutenir */}
      <section className="section section-noir support" aria-labelledby="h-support">
        <ZelligeBand />
        <div className="container">
          <SectionHead kicker={h.support.kicker} title={h.support.title} id="h-support" />
          <div className="columns">
            <article>
              <h3>{h.support.memberTitle}</h3>
              <p>{h.support.memberText}</p>
              {bulletin ? <DocumentLink doc={bulletin} locale={locale} dict={dict} /> : null}
              <p className="column-action">
                <Link className="btn btn-primary" href={pageHref(locale, "nous-soutenir/devenir-adherent")}>
                  {dict.nav.membership}
                </Link>
              </p>
            </article>
            <article>
              <h3>{h.support.donateTitle}</h3>
              <p>{h.support.donateText}</p>
              <BankDetails dict={dict} />
              <p className="column-action">
                <Link className="btn btn-secondary" href={pageHref(locale, "nous-soutenir/faire-un-don")}>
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
          <div className="columns columns-light">
            <article className="social-card">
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
            <article className="social-card">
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
        <div className="container split">
          <div className="split-aside">
            <SectionHead kicker={h.faq.kicker} title={h.faq.title} id="h-faq" />
            <Link className="text-link" href={pageHref(locale, "contact/faq")}>
              {dict.ui.allQuestions} <Icon name="arrow" size={16} className="flip-rtl" />
            </Link>
          </div>
          <FaqList faq={getFaq()} locale={locale} homeOnly />
        </div>
      </section>

      {/* 11. Accès */}
      <section className="section section-light" aria-labelledby="h-access">
        <div className="container access">
          <div>
            <SectionHead kicker={h.access.kicker} title={h.access.title} id="h-access" />
            <p className="address-moment">
              <a href={links.google} rel="noopener" target="_blank">
                {site.address.street}
                <br />
                {site.address.city}
              </a>
            </p>
            <ul className="info-list">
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
      <section className="section section-white affiliations" aria-labelledby="h-affiliations">
        <div className="container narrow center">
          <Khatam size={18} className="affiliations-mark" />
          <h2 id="h-affiliations" className="accroche">
            {h.affiliations.title}
          </h2>
          <p>{h.affiliations.text}</p>
          <p className="button-row center">
            <a className="btn btn-outline" href={site.affiliations.shoura} rel="noopener" target="_blank">
              shoura.lu
            </a>
            <a className="btn btn-outline" href={site.affiliations.waqf} rel="noopener" target="_blank">
              waqf.lu
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
