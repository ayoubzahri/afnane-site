"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { asset, pageHref } from "@/lib/links";

const INTERVAL = 6000; // défilement automatique toutes les 6 secondes

/**
 * Slider de l'accueil, sans bibliothèque : auto-défilement, pause au survol et au focus,
 * flèches, points, glisser sur mobile. En arabe, le sens est inversé (CSS + logique).
 * Images : public/images/slider/slide-1.webp … (générées depuis assets/slider/).
 */
export function Slider({
  locale,
  dict,
  images,
}: {
  locale: Locale;
  dict: Dictionary;
  images: (string | null)[];
}) {
  const slides = dict.home.slides;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const rtl = locale === "ar";

  const go = useCallback((i: number) => setIndex((i + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    if (paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = window.setTimeout(() => go(index + 1), INTERVAL);
    return () => window.clearTimeout(id);
  }, [index, paused, go]);

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) < 40) return;
    const forward = rtl ? dx > 0 : dx < 0;
    go(index + (forward ? 1 : -1));
  };

  return (
    <section
      className="slider"
      data-enter
      aria-roledescription="carousel"
      aria-label={dict.home.slides[0].kicker}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={onTouchEnd}
    >
      <div className="slides" style={{ transform: `translateX(${(rtl ? 1 : -1) * index * 100}%)` }}>
        {slides.map((slide, i) => (
          <div
            key={i}
            className="slide"
            role="group"
            aria-roledescription={dict.ui.slide}
            aria-label={`${i + 1} / ${slides.length}`}
            aria-hidden={i !== index}
            style={images[i] ? { backgroundImage: `url(${asset(images[i]!)})` } : undefined}
          >
            <div className="slide-veil" />
            <div className="container slide-content">
              <div className="slide-text-col">
                <p className="kicker">{slide.kicker}</p>
                <h2 className="slide-title accroche">{slide.title}</h2>
                <p className="slide-text">{slide.text}</p>
                <div className="button-row">
                  <Link href={pageHref(locale, slide.href)} className="btn btn-primary" tabIndex={i === index ? 0 : -1}>
                    {slide.cta}
                  </Link>
                  <Link href={pageHref(locale, "mosquee/horaires")} className="btn btn-secondary" tabIndex={i === index ? 0 : -1}>
                    {dict.nav.prayer}
                  </Link>
                </div>
              </div>
              {images[i] ? null : (
                <div className="slide-arch" aria-hidden="true">
                  <img src={asset("images/logo-sombre.png")} alt="" width={377} height={452} />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <button type="button" className="slider-arrow prev" onClick={() => go(index - 1)} aria-label={dict.ui.previous}>
        <span aria-hidden="true">‹</span>
      </button>
      <button type="button" className="slider-arrow next" onClick={() => go(index + 1)} aria-label={dict.ui.next}>
        <span aria-hidden="true">›</span>
      </button>
      <div className="slider-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            className={i === index ? "is-active" : undefined}
            aria-label={`${dict.ui.slide} ${i + 1}`}
            aria-current={i === index ? "true" : undefined}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </section>
  );
}
