// Arborescence du site (cahier des charges, « Arborescence du site »).
// Les adresses sont identiques dans toutes les langues : /fr/le-centre/, /ar/le-centre/…
// `page` = nom du fichier Markdown dans content/<langue>/.
// `hidden: true` = page non publiée tant que son contenu n'est pas confirmé.

export type NavKey =
  | "home"
  | "centre" | "about" | "mission" | "domains" | "board" | "affiliations" | "documents"
  | "mosque" | "prayer" | "jumua" | "services"
  | "activities" | "ourActivities" | "school" | "maqraa"
  | "support" | "membership" | "donate"
  | "contact" | "faq"
  | "legal" | "privacy" | "cookies";

export interface NavItem {
  key: NavKey;
  path: string; // sans la langue, sans barre finale ; "" pour l'accueil
  children?: NavItem[];
  hidden?: boolean;
}

export const mainNav: NavItem[] = [
  { key: "home", path: "" },
  {
    key: "centre",
    path: "le-centre",
    children: [
      { key: "about", path: "le-centre/qui-sommes-nous" },
      { key: "mission", path: "le-centre/buts-et-missions" },
      { key: "domains", path: "le-centre/domaines-d-action" },
      { key: "board", path: "le-centre/conseil-d-administration" },
      { key: "affiliations", path: "le-centre/affiliations" },
      { key: "documents", path: "le-centre/documents" },
    ],
  },
  {
    key: "mosque",
    path: "mosquee",
    children: [
      { key: "prayer", path: "mosquee/horaires" },
      { key: "jumua", path: "mosquee/jumua" },
      // Publier seulement si la mosquée propose ces services (à confirmer)
      { key: "services", path: "mosquee/services", hidden: true },
    ],
  },
  {
    key: "activities",
    path: "activites",
    children: [
      { key: "ourActivities", path: "activites/nos-activites" },
      { key: "school", path: "activites/ecole-coranique" },
      { key: "maqraa", path: "activites/maqraa" },
    ],
  },
  {
    key: "support",
    path: "nous-soutenir",
    children: [
      { key: "membership", path: "nous-soutenir/devenir-adherent" },
      { key: "donate", path: "nous-soutenir/faire-un-don" },
    ],
  },
  {
    key: "contact",
    path: "contact",
    children: [{ key: "faq", path: "contact/faq" }],
  },
];

export const legalNav: NavItem[] = [
  { key: "legal", path: "mentions-legales" },
  { key: "privacy", path: "confidentialite" },
  { key: "cookies", path: "cookies" },
];

/** Toutes les pages publiées hors accueil, à plat. */
export function allPages(): NavItem[] {
  const out: NavItem[] = [];
  const walk = (items: NavItem[]) => {
    for (const item of items) {
      if (item.hidden) continue;
      if (item.path) out.push(item);
      if (item.children) walk(item.children);
    }
  };
  walk(mainNav);
  walk(legalNav);
  return out;
}

export function findByPath(path: string): NavItem | undefined {
  return allPages().find((p) => p.path === path);
}

export function findByKey(key: NavKey): NavItem | undefined {
  return allPages().find((p) => p.key === key);
}

export function parentOf(path: string): NavItem | undefined {
  return mainNav.find((s) => s.children?.some((c) => c.path === path));
}
