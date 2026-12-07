import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { AccessMap } from "@/components/AccessMap";
import { mapLinks } from "@/lib/maps";
import { BankDetails } from "@/components/BankDetails";
import { DocumentLink, DocumentList } from "@/components/DocumentList";
import { FaqList } from "@/components/FaqList";
import { Icon } from "@/components/Icon";
import { MawaqitWidget, mawaqitPage } from "@/components/MawaqitWidget";
import { PageTemplate } from "@/components/PageTemplate";
import { Tiles } from "@/components/Tiles";
import { allPages, findByPath, mainNav, parentOf, type NavKey } from "@/config/navigation";
import { mailto, site } from "@/config/site";
import { locales, type Locale } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/dictionaries";
import { getActivities, getDocument, getDomains, getFaq, getPage } from "@/lib/content";
import { pageHref } from "@/lib/links";
import { alternates } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => allPages().map((p) => ({ lang, slug: p.path.split("/") })));
}

type Params = Promise<{ lang: string; slug: string[] }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale = lang as Locale;
  const path = slug.join("/");
  const item = findByPath(path);
  const page = getPage(locale, path);
  const dict = getDictionary(locale);
  return {
    title: page?.title || (item ? dict.nav[item.key] : undefined),
    description: page?.description || dict.meta.description,
    alternates: alternates(locale, path),
  };
}

export default async function ContentPage({ params }: { params: Params }) {
  const { lang, slug } = await params;
  const locale = lang as Locale;
  const path = slug.join("/");
  const item = findByPath(path);
  if (!item) notFound();

  const dict = getDictionary(locale);
  const page = getPage(locale, path);
  const parent = parentOf(path);

  let action: { label: string; href: string; external?: boolean } | undefined;
  if (page?.action) {
    const href = page.action.href;
    action = href.startsWith("~/")
      ? { label: page.action.label, href: pageHref(locale, href.slice(2).replace(/\/$/, "")) }
      : { label: page.action.label, href: href.replace("{email}", site.email).replace("{whatsapp}", site.whatsappChannel), external: true };
  }

  return (
    <PageTemplate
      locale={locale}
      dict={dict}
      title={page?.title || dict.nav[item.key]}
      intro={page?.intro}
      parent={parent ? { label: dict.nav[parent.key], path: parent.path } : undefined}
      fallback={page?.fallback}
      action={action}
    >
      {page?.html ? <div className="prose" dangerouslySetInnerHTML={{ __html: page.html }} /> : null}
      <Extra pageKey={item.key} path={path} locale={locale} dict={dict} />
    </PageTemplate>
  );
}

/** Blocs propres à certaines pages, ajoutés après le texte Markdown. */
function Extra({ pageKey, path, locale, dict }: { pageKey: NavKey; path: string; locale: Locale; dict: Dictionary }): ReactNode {
  const docs = (...ids: string[]) => {
    const found = ids.map(getDocument).filter((d) => d !== undefined);
    if (!found.length) return null;
    return (
      <ul className="doc-list">
        {found.map((doc) => (
          <li key={doc.id}>
            <DocumentLink doc={doc} locale={locale} dict={dict} />
          </li>
        ))}
      </ul>
    );
  };

  switch (pageKey) {
    case "centre":
    case "mosque":
    case "activities":
    case "support": {
      const section = mainNav.find((s) => s.path === path);
      return (
        <ul className="grid grid-3 section-index">
          {section?.children
            ?.filter((c) => !c.hidden)
            .map((child) => (
              <li key={child.key}>
                <Link className="card card-link" href={pageHref(locale, child.path)}>
                  <span>{dict.nav[child.key]}</span>
                  <Icon name="arrow" size={18} className="flip-rtl" />
                </Link>
              </li>
            ))}
        </ul>
      );
    }
    case "about":
      return docs("statuts", "reglement-interieur", "plaquette");
    case "mission":
      return docs("statuts");
    case "domains":
      return <Tiles items={getDomains()} locale={locale} />;
    case "affiliations":
      return (
        <div className="grid grid-2">
          <a className="card card-link" href={site.affiliations.shoura} rel="noopener" target="_blank">
            <span>Shoura · shoura.lu</span>
            <Icon name="arrow" size={18} className="flip-rtl" />
          </a>
          <a className="card card-link" href={site.affiliations.waqf} rel="noopener" target="_blank">
            <span>Fondation Waqf · waqf.lu</span>
            <Icon name="arrow" size={18} className="flip-rtl" />
          </a>
        </div>
      );
    case "documents":
      return <DocumentList locale={locale} dict={dict} />;
    case "prayer":
    case "jumua":
      return (
        <div className="prayer-full">
          <MawaqitWidget locale={locale} title={dict.ui.prayerTitle} />
          <p>
            <a className="text-link" href={mawaqitPage(locale)} rel="noopener" target="_blank">
              {dict.ui.seeOnMawaqit} <Icon name="arrow" size={16} className="flip-rtl" />
            </a>
          </p>
        </div>
      );
    case "services":
      return docs("regles-mosquee");
    case "ourActivities":
      return <Tiles items={getActivities()} locale={locale} variant="card" />;
    case "school":
      return (
        <>
          {docs("inscription-ecole", "reglement-ecole")}
          <p className="button-row">
            <a className="btn btn-outline" href={mailto("Inscription école coranique")}>
              <Icon name="mail" size={18} /> {site.email}
            </a>
          </p>
        </>
      );
    case "maqraa":
      return (
        <>
          {docs("inscription-maqraa")}
          <p className="button-row">
            <a className="btn btn-outline" href={mailto("Inscription maqraa")}>
              <Icon name="mail" size={18} /> {site.email}
            </a>
            <a className="btn btn-outline" href={site.whatsappContact} rel="noopener" target="_blank">
              <Icon name="whatsapp" size={18} /> {dict.ui.whatsapp}
            </a>
          </p>
        </>
      );
    case "membership":
      return docs("bulletin-adhesion");
    case "donate":
      return (
        <>
          <BankDetails dict={dict} />
          {docs("coordonnees-bancaires")}
        </>
      );
    case "contact":
      return <ContactBlock locale={locale} dict={dict} />;
    case "faq":
      return <FaqList faq={getFaq()} locale={locale} />;
    default:
      return null;
  }
}

function ContactBlock({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const links = mapLinks();
  return (
    <>
      <div className="grid grid-3">
        <a className="card card-link contact-card" href={`mailto:${site.email}`}>
          <Icon name="mail" />
          <span>
            <strong>{dict.ui.email}</strong>
            <br />
            {site.email}
          </span>
        </a>
        <a className="card card-link contact-card" href={site.whatsappContact} rel="noopener" target="_blank">
          <Icon name="whatsapp" />
          <span>
            <strong>{dict.ui.whatsapp}</strong>
          </span>
        </a>
        <div className="card contact-card">
          <Icon name="pin" />
          <address>
            <strong>{dict.ui.address}</strong>
            <br />
            {site.address.street}
            <br />
            {site.address.postalCode} {site.address.city}
          </address>
        </div>
      </div>
      <h2>{dict.home.access.title}</h2>
      <ul className="info-list">
        <li>
          <Icon name="bus" /> <span>{dict.home.access.bus}</span>
        </li>
        <li>
          <Icon name="parking" /> <span>{dict.home.access.parking}</span>
        </li>
      </ul>
      <AccessMap title={dict.ui.mapTitle} />
      <p className="button-row">
        <a className="btn btn-primary" href={links.google} rel="noopener" target="_blank">
          {dict.ui.openInGoogleMaps}
        </a>
        <a className="btn btn-outline" href={links.waze} rel="noopener" target="_blank">
          {dict.ui.openInWaze}
        </a>
        <Link className="btn btn-outline" href={pageHref(locale, "contact/faq")}>
          {dict.nav.faq}
        </Link>
      </p>
    </>
  );
}

