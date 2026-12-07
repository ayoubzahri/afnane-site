import { site } from "@/config/site";
import { languages, type Locale } from "@/i18n/config";

/** Widget Mawaqit : horaires du jour, Jumu'a, Ramadan, Aïd, mis à jour par Mawaqit. */
export function MawaqitWidget({ locale, title, compact = false }: { locale: Locale; title: string; compact?: boolean }) {
  const lang = languages[locale].mawaqit;
  const src = `https://mawaqit.net/${lang}/w/${site.mawaqit.slug}?showOnly5PrayerTimes=${compact ? 1 : 0}`;
  return (
    <iframe
      src={src}
      title={title}
      className={`widget-mawaqit${compact ? " is-compact" : ""}`}
      loading="lazy"
      scrolling="no"
    />
  );
}

export function mawaqitPage(locale: Locale) {
  return `https://mawaqit.net/${languages[locale].mawaqit}/${site.mawaqit.slug}`;
}
