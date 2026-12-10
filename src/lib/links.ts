import type { Locale } from "./i18n";

/** Préfixe de la recette GitHub Pages (« /afnane-site »), vide en production. */
export const base = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");

/** Adresse d'une page dans une langue. "~/contact" ou "contact" → /<langue>/contact/ */
export function pageHref(locale: Locale, adresse: string): string {
  const p = adresse.replace(/^~\//, "").replace(/^\/|\/$/g, "");
  return `${base}/${locale}/${p ? p + "/" : ""}`;
}

/** Fichier de public/ (PDF, image). */
export const asset = (p: string) => `${base}/${p.replace(/^\//, "")}`;

/** Résout un lien d'action : "~/page" interne, sinon externe (mailto:, https:). */
export const actionHref = (locale: Locale, href: string) =>
  href.startsWith("~/") ? pageHref(locale, href.slice(2)) : /^\/(documents|images)\//.test(href) ? `${base}${href}` : href;

/** Réécrit les liens du Markdown : "~/page" et "/documents/…", "/images/…". */
export function rewriteLinks(html: string, locale: Locale): string {
  return html
    .replace(/href="~\/([^"]*)"/g, (_m, p: string) => `href="${pageHref(locale, p)}"`)
    .replace(/(href|src)="\/(documents|images)\//g, `$1="${base}/$2/`);
}

export function mapLinks(address: string) {
  const q = encodeURIComponent(address);
  return {
    google: `https://www.google.com/maps/search/?api=1&query=${q}`,
    waze: `https://waze.com/ul?q=${q}&navigate=yes`,
  };
}
