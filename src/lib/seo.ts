import type { Metadata } from "next";
import { enabledLocales, languages, type Locale } from "@/i18n/config";

/** Balises hreflang et adresse canonique d'une page (chemin sans langue). */
export function alternates(locale: Locale, path: string): Metadata["alternates"] {
  const suffix = path ? `${path}/` : "";
  const languagesMap: Record<string, string> = {};
  for (const l of enabledLocales) languagesMap[languages[l].hreflang] = `/${l}/${suffix}`;
  languagesMap["x-default"] = `/fr/${suffix}`;
  return { canonical: `/${locale}/${suffix}`, languages: languagesMap };
}
