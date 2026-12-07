export const locales = ["fr", "ar", "en", "bs", "lb"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

/**
 * Langues affichées dans le sélecteur.
 * Si une traduction n'est pas prête, passer `enabled` à false : la langue est
 * masquée du sélecteur et activée dès qu'elle est relue (cahier des charges).
 */
export const languages: Record<
  Locale,
  { label: string; short: string; dir: "ltr" | "rtl"; enabled: boolean; mawaqit: string; hreflang: string }
> = {
  fr: { label: "Français", short: "FR", dir: "ltr", enabled: true, mawaqit: "fr", hreflang: "fr" },
  ar: { label: "العربية", short: "AR", dir: "rtl", enabled: true, mawaqit: "ar", hreflang: "ar" },
  en: { label: "English", short: "EN", dir: "ltr", enabled: true, mawaqit: "en", hreflang: "en" },
  bs: { label: "Bosanski", short: "BS", dir: "ltr", enabled: true, mawaqit: "bs", hreflang: "bs" },
  lb: { label: "Lëtzebuergesch", short: "LB", dir: "ltr", enabled: true, mawaqit: "fr", hreflang: "lb" },
};

export const enabledLocales = locales.filter((l) => languages[l].enabled);

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
