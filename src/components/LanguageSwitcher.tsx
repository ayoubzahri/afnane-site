"use client";

import { usePathname } from "next/navigation";
import { enabledLocales, languages, type Locale } from "@/i18n/config";
import { basePath } from "@/lib/links";

export const LANG_KEY = "afnane-langue";

/** Sélecteur visible en haut de chaque page ; la langue choisie est mémorisée. */
export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() || `/${locale}/`;
  const rest = pathname.replace(/^\/[a-z]{2}(?=\/|$)/, "");

  return (
    <nav className="lang-switcher" aria-label={label}>
      <ul>
        {enabledLocales.map((l) => (
          <li key={l}>
            <a
              href={`${basePath}/${l}${rest || "/"}`}
              hrefLang={languages[l].hreflang}
              lang={l}
              aria-current={l === locale ? "true" : undefined}
              title={languages[l].label}
              onClick={() => {
                try {
                  localStorage.setItem(LANG_KEY, l);
                } catch {}
              }}
            >
              {languages[l].short}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
