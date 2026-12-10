import { allPages, reglages } from "../lib/data";
import { enabledLocales } from "../lib/i18n";

/** Plan du site : toutes les pages publiées dans chaque langue, avec leurs équivalents hreflang. */
export function GET() {
  const d = reglages().domaine;
  const paths = ["", ...allPages().map((p) => p.adresse)];
  const urls = enabledLocales.flatMap((l) =>
    paths.map((p) => {
      const s = p ? `${p}/` : "";
      const alt = enabledLocales.map((a) => `<xhtml:link rel="alternate" hreflang="${a}" href="${d}/${a}/${s}"/>`).join("") + `<xhtml:link rel="alternate" hreflang="x-default" href="${d}/fr/${s}"/>`;
      return `<url><loc>${d}/${l}/${s}</loc>${alt}</url>`;
    }),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join("")}</urlset>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}
