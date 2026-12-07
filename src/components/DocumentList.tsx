import { getDocuments, t, type DocumentEntry } from "@/lib/content";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { asset } from "@/lib/links";
import { Icon } from "./Icon";

export function formatSize(bytes: number, unit: Dictionary["ui"]["sizeUnit"], locale: Locale) {
  const nf = new Intl.NumberFormat(locale === "lb" ? "de-LU" : locale, { maximumFractionDigits: 1 });
  if (bytes < 1024) return `${bytes} ${unit.b}`;
  if (bytes < 1024 * 1024) return `${nf.format(bytes / 1024)} ${unit.kb}`;
  return `${nf.format(bytes / 1024 / 1024)} ${unit.mb}`;
}

export function DocumentLink({ doc, locale, dict }: { doc: DocumentEntry; locale: Locale; dict: Dictionary }) {
  return (
    <a className="doc-link" href={asset(`documents/${doc.file}`)} download hrefLang="fr" type="application/pdf">
      <Icon name="download" />
      <span>
        <span className="doc-title">{t(doc.title, locale)}</span>
        <span className="doc-meta">
          PDF · {formatSize(doc.size, dict.ui.sizeUnit, locale)}
          {locale !== "fr" ? ` · ${dict.ui.inFrench}` : ""}
        </span>
      </span>
    </a>
  );
}

/** Page Documents : générée à la compilation depuis src/data/documents.yaml, par catégorie. */
export function DocumentList({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { categories, documents } = getDocuments();
  return (
    <div className="doc-categories">
      {categories.map((cat) => {
        const docs = documents.filter((d) => d.category === cat.id);
        if (!docs.length) return null;
        return (
          <section key={cat.id} aria-labelledby={`cat-${cat.id}`}>
            <h2 id={`cat-${cat.id}`}>{t(cat.title, locale)}</h2>
            <ul className="doc-list">
              {docs.map((doc) => (
                <li key={doc.id}>
                  <DocumentLink doc={doc} locale={locale} dict={dict} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
