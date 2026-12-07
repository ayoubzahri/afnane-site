// Lecture des contenus au moment de la compilation (site statique).
import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { marked } from "marked";
import { defaultLocale, type Locale } from "@/i18n/config";
import { rewriteLinks } from "@/lib/links";

const root = process.cwd();
const dataDir = path.join(root, "src/data");
const contentDir = path.join(root, "content");
const publicDir = path.join(root, "public");

export type Translated = Partial<Record<Locale, string>>;

/** Texte dans la langue demandée, sinon en français. */
export function t(value: Translated | undefined, locale: Locale): string {
  if (!value) return "";
  return value[locale] ?? value[defaultLocale] ?? "";
}

function readYaml<T>(file: string): T {
  return YAML.parse(fs.readFileSync(path.join(dataDir, file), "utf8")) as T;
}

export interface Tile {
  id: string;
  icon: string;
  title: Translated;
  text: Translated;
}
export const getDomains = () => readYaml<Tile[]>("domaines.yaml");
export const getActivities = () => readYaml<Tile[]>("activites.yaml");

export interface Faq {
  themes: { id: string; title: Translated }[];
  questions: { theme: string; home?: boolean; q: Translated; a: Translated }[];
}
export const getFaq = () => readYaml<Faq>("faq.yaml");

export interface DocumentEntry {
  id: string;
  category: string;
  file: string;
  title: Translated;
  size: number;
}
export function getDocuments() {
  const raw = readYaml<{
    categories: { id: string; title: Translated }[];
    documents: Omit<DocumentEntry, "size">[];
  }>("documents.yaml");
  const documents: DocumentEntry[] = [];
  for (const doc of raw.documents) {
    const file = path.join(publicDir, "documents", doc.file);
    // Un document dont le PDF n'est pas encore déposé n'est pas affiché.
    if (fs.existsSync(file)) documents.push({ ...doc, size: fs.statSync(file).size });
  }
  return { categories: raw.categories, documents };
}

export function getDocument(id: string): DocumentEntry | undefined {
  return getDocuments().documents.find((d) => d.id === id);
}

export interface PageContent {
  title: string;
  intro?: string;
  description?: string;
  action?: { label: string; href: string };
  html: string;
  /** true si la page n'existe pas dans la langue demandée (affichée en français). */
  fallback: boolean;
}

/**
 * Charge content/<langue>/<page>.md (front matter YAML + Markdown).
 * Si la traduction n'existe pas encore, la version française est utilisée.
 */
export function getPage(locale: Locale, slug: string): PageContent | null {
  const name = slug.replace(/\//g, "--") + ".md";
  let file = path.join(contentDir, locale, name);
  let fallback = false;
  if (!fs.existsSync(file)) {
    file = path.join(contentDir, defaultLocale, name);
    fallback = locale !== defaultLocale;
    if (!fs.existsSync(file)) return null;
  }
  const source = fs.readFileSync(file, "utf8");
  const match = source.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const front = match ? (YAML.parse(match[1]) ?? {}) : {};
  const body = match ? match[2] : source;
  return {
    title: front.title ?? "",
    intro: front.intro,
    description: front.description ?? front.intro,
    action: front.action,
    html: rewriteLinks(marked.parse(body, { async: false }) as string, locale),
    fallback,
  };
}
