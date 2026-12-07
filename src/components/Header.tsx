"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav } from "@/config/navigation";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { asset, pageHref } from "@/lib/links";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || "";
  const current = pathname.replace(/^\/[a-z]{2}\/?/, "").replace(/\/$/, "");

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
  }, [open]);

  const isActive = (path: string) => (path === "" ? current === "" : current === path || current.startsWith(path + "/"));

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href={pageHref(locale, "")} className="brand" aria-label={dict.nav.home}>
          <img src={asset("images/logo-sombre.png")} alt="Centre islamique et culturel Afnane" width={52} height={62} />
        </Link>

        <nav id="main-nav" className={`main-nav${open ? " is-open" : ""}`} aria-label={dict.ui.menu}>
          <ul>
            {mainNav.map((item) => {
              const children = item.children?.filter((c) => !c.hidden);
              return (
                <li key={item.key} className={children?.length ? "has-children" : undefined}>
                  <Link href={pageHref(locale, item.path)} aria-current={isActive(item.path) ? "page" : undefined}>
                    {dict.nav[item.key]}
                  </Link>
                  {children?.length ? (
                    <ul className="submenu">
                      {children.map((child) => (
                        <li key={child.key}>
                          <Link href={pageHref(locale, child.path)} aria-current={current === child.path ? "page" : undefined}>
                            {dict.nav[child.key]}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="header-actions">
          <LanguageSwitcher locale={locale} label={dict.ui.language} />
          <Link href={pageHref(locale, "nous-soutenir/faire-un-don")} className="btn btn-primary btn-donate">
            {dict.ui.donate}
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">{open ? dict.ui.closeMenu : dict.ui.menu}</span>
            <span className="burger" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
