import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "leaflet/dist/leaflet.css";
import "@/styles/fonts.css";
import "@/styles/globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LanguageSuggest } from "@/components/LanguageSuggest";
import { site } from "@/config/site";
import { enabledLocales, languages, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { asset } from "@/lib/links";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = { themeColor: "#0F0E0C", width: "device-width", initialScale: 1 };

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const dict = getDictionary(lang as Locale);
  return {
    metadataBase: new URL(site.domain),
    title: { default: dict.meta.title, template: `%s · Afnane` },
    description: dict.meta.description,
    icons: { icon: asset("images/logo.png") },
    // Recette GitHub Pages : NOINDEX=1 pour qu'elle ne soit pas référencée.
    robots: process.env.NOINDEX === "1" ? { index: false, follow: false } : undefined,
  };
}

export default async function LangLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const suggestDicts = Object.fromEntries(enabledLocales.map((l) => [l, getDictionary(l).ui]));

  return (
    <html lang={locale} dir={languages[locale].dir}>
      <body>
        <a href="#contenu" className="skip-link">
          {dict.ui.skipToContent}
        </a>
        <LanguageSuggest locale={locale} dicts={suggestDicts} />
        <Header locale={locale} dict={dict} />
        <main id="contenu" tabIndex={-1}>
          {children}
        </main>
        <Footer locale={locale} dict={dict} />
      </body>
    </html>
  );
}
