import { t, type Tile } from "@/lib/content";
import type { Locale } from "@/i18n/config";
import { Icon } from "./Icon";

/** Liste réglée (filets fins, pas de cartes) : domaines d'action (3 colonnes) ou activités (4). */
export function Tiles({ items, locale, variant = "tile" }: { items: Tile[]; locale: Locale; variant?: "tile" | "card" }) {
  return (
    <ul className={`ruled ${variant === "tile" ? "ruled-3" : "ruled-4"}`}>
      {items.map((item, i) => (
        <li key={item.id}>
          <span className="ruled-top">
            <Icon name={item.icon} size={22} />
            <span className="ruled-num" dir="ltr">
              {String(i + 1).padStart(2, "0")}
            </span>
          </span>
          <h3>{t(item.title, locale)}</h3>
          <p>{t(item.text, locale)}</p>
        </li>
      ))}
    </ul>
  );
}
