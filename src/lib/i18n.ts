import { reglages } from "./data";

export const locales = ["fr", "ar", "en", "bs", "lb"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export const languages: Record<Locale, { label: string; short: string; dir: "ltr" | "rtl"; mawaqit: string; intl: string }> = {
  fr: { label: "Français", short: "FR", dir: "ltr", mawaqit: "fr", intl: "fr-FR" },
  ar: { label: "العربية", short: "AR", dir: "rtl", mawaqit: "ar", intl: "ar" },
  en: { label: "English", short: "EN", dir: "ltr", mawaqit: "en", intl: "en-GB" },
  bs: { label: "Bosanski", short: "BS", dir: "ltr", mawaqit: "bs", intl: "bs" },
  lb: { label: "Lëtzebuergesch", short: "LB", dir: "ltr", mawaqit: "fr", intl: "lb" },
};

/** Langues activées dans contenu/reglages/site.yaml (le français l'est toujours). */
export const enabledLocales: Locale[] = locales.filter((l) => l === "fr" || reglages().langues?.[l] !== false);
