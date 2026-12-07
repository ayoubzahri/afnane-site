import type { Locale } from "../config";
import fr from "./fr";
import ar from "./ar";
import en from "./en";
import bs from "./bs";
import lb from "./lb";

export type Dictionary = typeof fr;

const dictionaries: Record<Locale, Dictionary> = { fr, ar, en, bs, lb };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
