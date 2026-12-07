import { reglages } from "../lib/data";

export function GET() {
  // La recette GitHub Pages (NOINDEX=1) n'est pas référencée.
  const body = process.env.NOINDEX === "1" ? "User-agent: *\nDisallow: /\n" : `User-agent: *\nAllow: /\nSitemap: ${reglages().domaine}/sitemap.xml\n`;
  return new Response(body);
}
