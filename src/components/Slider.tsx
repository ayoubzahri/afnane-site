"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { asset, pageHref } from "@/lib/links";
import { ZelligePattern } from "./Ornament";

const INTERVAL = 7000; // défilement automatique toutes les 7 secondes

/**
 * Accueil : texte à gauche, « fenêtre » en arc à droite (la forme du logo et des portes
 * marocaines). Les diapositives se succèdent en fondu ; les onglets en bas servent de
 * navigation et montrent le temps restant. Pause au survol, au focus et en mouvement réduit.
 * Images : public/images/slider/slide-1.webp … ; sans photo, l'arc montre la trame de zellige.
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
  const [still, setStill] = useState(false);
  const touchX = useRef<number | null>(null);
  const rtl = locale === "ar";

  const go = useCallback((i: number) => setIndex((i + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (paused || still) return;
    const id = window.setTimeout(() => go(index + 1), INTERVAL);
    return () => window.clearTimeout(id);
  }, [index, paused, still, go]);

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
      className={`hero${paused || still ? " is-paused" : ""}`}
      aria-roledescription="carousel"
      aria-label={dict.meta.title}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={onTouchEnd}
    >
      <div className="container hero-grid">
        <div className="hero-copy">
          {slides.map((slide, i) => (
            <div
              key={i}
              className={`hero-slide${i === index ? " is-active" : ""}`}
              role="group"
              aria-roledescription={dict.ui.slide}
              aria-label={`${i + 1} / ${slides.length}`}
              aria-hidden={i !== index}
            >
              <p className="hero-count">
                <span dir="ltr">
                  {String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
                </span>
                <span className="hero-rule" aria-hidden="true" />
                <span>{slide.kicker}</span>
              </p>
              <h2 className="hero-title accroche">{slide.title}</h2>
              <p className="hero-text">{slide.text}</p>
              <Link href={pageHref(locale, slide.href)} className="btn btn-primary" tabIndex={i === index ? 0 : -1}>
                {slide.cta}
              </Link>
            </div>
          ))}
        </div>

        <div className="hero-arch" aria-hidden="true">
          <div className="arch-window">
            {images.some(Boolean) ? (
              images.map((src, i) =>
                src ? (
                  <img key={i} src={asset(src)} alt="" className={i === index ? "is-active" : undefined} />
                ) : null,
              )
            ) : (
              <>
                <ZelligePattern className="arch-pattern" tile={56} />
                <span className="arch-mark">
                  <img src={asset("images/logo.png")} alt="" width={376} height={470} />
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="container hero-tabs">
        {slides.map((slide, i) => (
          <button
            key={i}
            type="button"
            className={i === index ? "is-active" : undefined}
            aria-label={`${dict.ui.slide} ${i + 1} : ${slide.title}`}
            aria-current={i === index ? "true" : undefined}
            onClick={() => go(i)}
          >
            <span className="tab-label">{slide.kicker}</span>
            <span className="tab-bar">
              <span style={{ animationDuration: `${INTERVAL}ms` }} />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
