import { t, type Tile } from "@/lib/content";
import type { Locale } from "@/i18n/config";
import { Icon } from "./Icon";

export function Tiles({ items, locale, variant = "tile" }: { items: Tile[]; locale: Locale; variant?: "tile" | "card" }) {
  return (
    <ul className={`grid ${variant === "tile" ? "grid-3" : "grid-4"}`}>
      {items.map((item) => (
        <li key={item.id} className={variant}>
          <span className="tile-icon">
            <Icon name={item.icon} />
          </span>
          <h3>{t(item.title, locale)}</h3>
          <p>{t(item.text, locale)}</p>
        </li>
      ))}
    </ul>
  );
}
