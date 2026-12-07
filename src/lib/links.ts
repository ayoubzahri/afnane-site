import type { Locale } from "@/i18n/config";

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Adresse d'une page, pour <Link> (Next ajoute lui-même basePath). */
export function pageHref(locale: Locale, path: string): string {
  return path ? `/${locale}/${path}/` : `/${locale}/`;
}

/** Adresse d'un fichier de public/ (PDF, image), pour <a>, <img>, CSS. */
export function asset(path: string): string {
  return `${basePath}/${path.replace(/^\//, "")}`;
}

/**
 * Réécrit les liens du Markdown :
 *  - "~/le-centre/documents" → page dans la langue courante
 *  - "/documents/…" ou "/images/…" → fichier statique (avec basePath)
 */
export function rewriteLinks(html: string, locale: Locale): string {
  return html
    .replace(/href="~\/([^"]*?)\/?"/g, (_m, p: string) => `href="${basePath}/${locale}/${p ? p + "/" : ""}"`)
    .replace(/(href|src)="\/(documents|images)\//g, `$1="${basePath}/$2/`);
}
