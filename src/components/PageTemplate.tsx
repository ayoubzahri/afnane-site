import Link from "next/link";
import type { ReactNode } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { pageHref } from "@/lib/links";
import { ZelligePattern } from "./Ornament";

/** Gabarit commun : titre, introduction, contenu, bouton d'action en bas. */
export function PageTemplate({
  locale,
  dict,
  title,
  intro,
  parent,
  fallback,
  action,
  children,
}: {
  locale: Locale;
  dict: Dictionary;
  title: string;
  intro?: string;
  parent?: { label: string; path: string };
  fallback?: boolean;
  action?: { label: string; href: string; external?: boolean };
  children: ReactNode;
}) {
  return (
    <>
      <header className="page-hero">
        <span className="page-hero-arch" aria-hidden="true">
          <ZelligePattern tile={48} />
        </span>
        <div className="container">
          {parent ? (
            <nav aria-label="Fil d'Ariane" className="breadcrumb">
              <Link href={pageHref(locale, "")}>{dict.nav.home}</Link>
              <span aria-hidden="true"> / </span>
              <Link href={pageHref(locale, parent.path)}>{parent.label}</Link>
            </nav>
          ) : null}
          <h1 className="accroche">{title}</h1>
          {intro ? <p className="lead">{intro}</p> : null}
        </div>
      </header>
      <div className="section section-light">
        <div className="container page-body">
          {fallback ? (
            <p className="notice" role="note">
              {dict.ui.notTranslated}
            </p>
          ) : null}
          {children}
          {action ? (
            <p className="page-action">
              {action.external ? (
                <a className="btn btn-primary" href={action.href} rel="noopener">
                  {action.label}
                </a>
              ) : (
                <Link className="btn btn-primary" href={action.href}>
                  {action.label}
                </Link>
              )}
            </p>
          ) : null}
        </div>
      </div>
    </>
  );
}
