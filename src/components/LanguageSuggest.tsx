"use client";

import { useEffect, useState } from "react";
import { enabledLocales, languages, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { basePath } from "@/lib/links";
import { LANG_KEY } from "./LanguageSwitcher";

const DISMISS_KEY = "afnane-langue-proposee";

/**
 * À la première visite, propose la langue du navigateur, sans redirection forcée.
 * Le bandeau s'affiche une seule fois ; il disparaît dès qu'une langue est choisie.
 */
export function LanguageSuggest({ locale, dicts }: { locale: Locale; dicts: Record<string, Dictionary["ui"]> }) {
  const [suggested, setSuggested] = useState<Locale | null>(null);

  useEffect(() => {
    try {
      if (localStorage.getItem(LANG_KEY) || localStorage.getItem(DISMISS_KEY)) return;
      const browser = (navigator.languages || [navigator.language]).map((l) => l.slice(0, 2).toLowerCase());
      const match = browser.find((l) => (enabledLocales as readonly string[]).includes(l)) as Locale | undefined;
      if (match && match !== locale) setSuggested(match);
    } catch {}
  }, [locale]);

  if (!suggested) return null;
  const ui = dicts[suggested];
  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {}
    setSuggested(null);
  };
  const rest = window.location.pathname.slice(basePath.length).replace(/^\/[a-z]{2}(?=\/|$)/, "");

  return (
    <div className="lang-suggest" lang={suggested} dir={languages[suggested].dir} role="region" aria-label={ui.language}>
      <div className="container lang-suggest-inner">
        <span>{ui.suggestLanguage}</span>
        <a
          className="btn btn-primary btn-small"
          href={`${basePath}/${suggested}${rest || "/"}`}
          onClick={() => {
            try {
              localStorage.setItem(LANG_KEY, suggested);
            } catch {}
          }}
        >
          {ui.suggestSwitch}
        </a>
        <button type="button" className="btn-link" onClick={dismiss}>
          {ui.dismiss}
        </button>
      </div>
    </div>
  );
}
