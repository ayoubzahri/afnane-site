import type { MetadataRoute } from "next";
import { allPages } from "@/config/navigation";
import { site } from "@/config/site";
import { enabledLocales, languages } from "@/i18n/config";

export const dynamic = "force-static";

/** Plan du site : toutes les pages publiées, dans chaque langue, avec leurs équivalents hreflang. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...allPages().map((p) => p.path)];
  return enabledLocales.flatMap((locale) =>
    paths.map((path) => {
      const suffix = path ? `${path}/` : "";
      return {
        url: `${site.domain}/${locale}/${suffix}`,
        alternates: {
          languages: Object.fromEntries(enabledLocales.map((l) => [languages[l].hreflang, `${site.domain}/${l}/${suffix}`])),
        },
      };
    }),
  );
}
