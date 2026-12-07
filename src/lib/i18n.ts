import { reglages } from "./data";

export const locales = ["fr", "ar", "en", "bs", "lb"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export const languages: Record<Locale, { label: string; short: string; dir: "ltr" | "rtl"; mawaqit: string }> = {
  fr: { label: "Français", short: "FR", dir: "ltr", mawaqit: "fr" },
  ar: { label: "العربية", short: "AR", dir: "rtl", mawaqit: "ar" },
  en: { label: "English", short: "EN", dir: "ltr", mawaqit: "en" },
  bs: { label: "Bosanski", short: "BS", dir: "ltr", mawaqit: "bs" },
  lb: { label: "Lëtzebuergesch", short: "LB", dir: "ltr", mawaqit: "fr" },
};

/** Langues activées dans contenu/reglages/site.yaml (le français l'est toujours). */
export const enabledLocales: Locale[] = locales.filter((l) => l === "fr" || reglages().langues?.[l] !== false);
