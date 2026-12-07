import { t, type Faq } from "@/lib/content";
import type { Locale } from "@/i18n/config";

/** FAQ en accordéon (<details>) : accessible au clavier, sans JavaScript. */
export function FaqList({ faq, locale, homeOnly = false }: { faq: Faq; locale: Locale; homeOnly?: boolean }) {
  if (homeOnly) {
    return <Accordion items={faq.questions.filter((q) => q.home)} locale={locale} />;
  }
  return (
    <div className="faq-themes">
      {faq.themes.map((theme) => {
        const items = faq.questions.filter((q) => q.theme === theme.id);
        if (!items.length) return null;
        return (
          <section key={theme.id} aria-labelledby={`faq-${theme.id}`}>
            <h2 id={`faq-${theme.id}`}>{t(theme.title, locale)}</h2>
            <Accordion items={items} locale={locale} />
          </section>
        );
      })}
    </div>
  );
}

function Accordion({ items, locale }: { items: Faq["questions"]; locale: Locale }) {
  return (
    <div className="accordion">
      {items.map((item, i) => (
        <details key={i}>
          <summary>{t(item.q, locale)}</summary>
          <p>{t(item.a, locale)}</p>
        </details>
      ))}
    </div>
  );
}
