// Lecture des contenus éditables au moment de la compilation (site statique).
import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { marked } from "marked";
import type { Locale } from "./i18n";
import { rewriteLinks } from "./links";

const root = process.cwd();
// src/data/*.yaml (réglages, menu, listes), src/i18n/<langue>.yaml (textes), src/content/pages/<langue>/*.md (pages)
const dir = (...p: string[]) => path.join(root, "src", ...p);
const cache = new Map<string, unknown>();

function readYaml<T>(file: string): T {
  if (!cache.has(file)) cache.set(file, YAML.parse(fs.readFileSync(dir(file), "utf8")));
  return cache.get(file) as T;
}

export type Translated = Partial<Record<Locale, string>>;
export function t(value: Translated | undefined, locale: Locale): string {
  if (!value) return "";
  return value[locale] || value.fr || "";
}

export interface Reglages {
  nom: string;
  domaine: string;
  email: string;
  telephone: string;
  adresse: { rue: string; code_postal: string; ville: string; pays: string; latitude: number; longitude: number; bus?: string; parking?: string };
  liens: { whatsapp_chaine: string; whatsapp_contact: string; facebook: string; shoura: string; waqf: string };
  /** Heure fixe de la Joumou'a */
  jumua: string;
  jumua_ete?: string;
  /** Paiement en ligne (SumUp) pour le bouton « Faire un don » */
  don_en_ligne: string;
  /** Adresse qui reçoit les inscriptions en ligne (FormSubmit) */
  formulaire_email: string;
  banque: { titulaire: string; adresse?: string; banque?: string; iban: string; bic: string; reference: string };
  legal: { rcs: string; siege: string; responsable: string; hebergeur: string };
  langues: Partial<Record<Locale, boolean>>;
  slider: string[];
}
export const reglages = () => readYaml<Reglages>("data/site.yaml");

export interface MenuItem {
  cle: string;
  adresse: string;
  masquee?: boolean;
  sous_pages?: MenuItem[];
}
export const menu = () => readYaml<{ principal: MenuItem[]; pied_de_page: MenuItem[] }>("data/menu.yaml");

/** Toutes les pages publiées (hors accueil), à plat. */
export function allPages(): MenuItem[] {
  const out: MenuItem[] = [];
  const walk = (items: MenuItem[]) => {
    for (const item of items) {
      if (item.masquee) continue;
      if (item.adresse) out.push(item);
      if (item.sous_pages) walk(item.sous_pages);
    }
  };
  walk(menu().principal);
  walk(menu().pied_de_page);
  return out;
}
export const parentOf = (adresse: string) => menu().principal.find((s) => s.sous_pages?.some((c) => c.adresse === adresse));

// Textes de l'interface et de l'accueil
export type Textes = {
  meta: { title: string; description: string; siteName: string; imageAlt: string; photoAlt?: Record<string, string> };
  nav: Record<string, string>;
  ui: Record<string, string> & { sizeUnit: { b: string; kb: string; mb: string } };
  home: {
    slides: { kicker: string; title: string; text: string; cta: string; href: string }[];
    [section: string]: any;
  };
  /** Accueil « Kiswa » : textes des sections éditoriales */
  kiswa: Record<string, any>;
  /** Charte « jardin enluminé » : horaires (arc du cadran) et hero */
  jardin: Record<string, any>;
  /** Révision du 10 décembre : horaires locaux, adhésion, conseil d'administration */
  afnane: Record<string, any>;
};
export function textes(locale: Locale): Textes {
  const fr = readYaml<Textes>("i18n/fr.yaml");
  if (locale === "fr") return fr;
  const own = readYaml<Textes>(`i18n/${locale}.yaml`);
  // Une clé absente dans une traduction reprend le texte français.
  const merge = (a: any, b: any): any =>
    Array.isArray(a) ? (Array.isArray(b) && b.length ? b : a)
    : a && typeof a === "object" ? Object.fromEntries(Object.keys(a).map((k) => [k, merge(a[k], b?.[k])]))
    : b ?? a;
  return merge(fr, own);
}

export interface Tile {
  id: string;
  icon: string;
  title: Translated;
  text: Translated;
}
export interface Conseil { designe_le: Translated; fonctions: Record<string, Translated>; membres: { nom: string; fonction: string }[] }
export const inscription = () => readYaml<{ champs: Record<string, Translated> } & Record<string, any>>("data/inscription.yaml");
export const conseil = () => readYaml<Conseil>("data/conseil.yaml");
export const domaines = () => readYaml<Tile[]>("data/domaines.yaml");
export const activites = () => readYaml<Tile[]>("data/activites.yaml");

export interface Faq {
  themes: { id: string; title: Translated }[];
  questions: { theme: string; home?: boolean; q: Translated; a: Translated }[];
}
export const faq = () => readYaml<Faq>("data/faq.yaml");

export interface Doc {
  id: string;
  category: string;
  file: string;
  title: Translated;
  size: number;
}
export function documents() {
  const raw = readYaml<{ categories: { id: string; title: Translated }[]; documents: Omit<Doc, "size">[] }>("data/documents.yaml");
  const docs: Doc[] = [];
  for (const d of raw.documents) {
    const file = path.join(root, "public/documents", d.file);
    if (fs.existsSync(file)) docs.push({ ...d, size: fs.statSync(file).size });
  }
  return { categories: raw.categories, documents: docs };
}
export const documentById = (id: string) => documents().documents.find((d) => d.id === id);

export interface Page {
  title: string;
  intro?: string;
  action?: { label: string; href: string };
  html: string;
  fallback: boolean;
}

/** src/content/pages/<langue>/<adresse avec -- à la place de />.md ; à défaut, la version française. */
export function page(locale: Locale, adresse: string): Page | null {
  const name = adresse.replace(/\//g, "--") + ".md";
  let file = dir("content", "pages", locale, name);
  let fallback = false;
  if (!fs.existsSync(file)) {
    file = dir("content", "pages", "fr", name);
    fallback = locale !== "fr";
    if (!fs.existsSync(file)) return null;
  }
  const source = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const m = source.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const front = m ? (YAML.parse(m[1]) ?? {}) : {};
  const body = m ? m[2] : source;
  const r = reglages();
  const fill = (s: string) => s.replaceAll("{email}", r.email).replaceAll("{whatsapp}", r.liens.whatsapp_chaine);
  return {
    title: front.title ?? "",
    intro: front.intro,
    action: front.action?.label && front.action?.href ? { label: front.action.label, href: fill(front.action.href) } : undefined,
    html: rewriteLinks(marked.parse(fill(body), { async: false }) as string, locale),
    fallback,
  };
}

// Photos des pages intérieures et crédits (src/data/photos.yaml)
export interface Credit { fichier: string; sujet: string; auteur: string; site: string; url: string }
export const photos = () => readYaml<{ pages: Record<string, string>; credits: Credit[] }>("data/photos.yaml");

/** Texte alternatif d'une photo (src/assets/photos/<nom>.jpg), d'après meta.photoAlt de la langue. */
export function photoAlt(t: Textes, img?: { src: string }) {
  if (!img) return "";
  const cle = Object.keys(t.meta.photoAlt ?? {}).find((k) => img.src.includes(k));
  return cle ? t.meta.photoAlt![cle] : "";
}
