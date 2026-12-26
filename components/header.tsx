"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Brand } from "./brand";
import { LanguageDropdown, LanguageToggle } from "./language-switcher";
import { content, localePath, type Lang } from "./content";

function useNav(lang: Lang) {
  const pathname = usePathname() ?? "";
  const t = content[lang];
  const onDreaming = pathname === localePath(lang, "/dreaming");
  const items = [
    { label: t.nav.home, href: localePath(lang) },
    { label: t.nav.how, href: localePath(lang, "#how") },
    { label: t.nav.team, href: localePath(lang, "#team") },
  ];
  const intro = { label: t.ctaIntro, href: localePath(lang, "/dreaming") };
  const join = { label: t.ctaJoin, href: localePath(lang, "#team") };
  // Mockups: the homepage promotes the intro series, the Dreaming page promotes joining.
  const [primary, secondary] = onDreaming ? [join, intro] : [intro, join];
  return { pathname, items, primary, secondary };
}

export function Header({ lang }: { lang: Lang }) {
  const t = content[lang].nav;
  const { pathname, items, primary, secondary } = useNav(lang);
  const [open, setOpen] = useState(false);

  // Close on navigation, and on Esc (same behaviour as the old mobile menu, plus keyboard).
  useEffect(() => setOpen(false), [pathname]);

  // Publish the header's height for scroll-padding-top (see globals.css).
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const root = document.documentElement;
    // Only the bar itself counts, not the open mobile menu panel below it.
    const update = () => root.style.setProperty("--header-h", `${Math.round(el.getBoundingClientRect().height)}px`);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header ref={headerRef} className="sticky top-0 z-50 bg-white lg:static">
      <div className="mx-auto flex max-w-[1248px] items-center justify-between gap-4 px-6 py-3.5 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:py-[22px]">
        <Brand href={localePath(lang)} />

        <nav className="hidden gap-7 text-[15px] font-medium lg:flex" aria-label="Main">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-ink no-underline hover:text-brand"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 justify-self-end">
          <div className="hidden lg:block">
            <LanguageDropdown lang={lang} label={t.language} />
          </div>
          <Link
            href={primary.href}
            className="hidden rounded-full bg-brand px-[22px] py-3 text-[15px] font-bold text-white no-underline hover:bg-brand-dark lg:inline-block"
          >
            {primary.label}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.close : t.open}
            className="inline-flex items-center justify-center rounded-full p-2 text-ink hover:bg-soft lg:hidden"
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="absolute left-0 top-full w-full border-t border-line bg-white shadow-lg lg:hidden">
          <nav className="flex flex-col space-y-3 p-4" aria-label="Main">
            <div className="space-y-1">
              {items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={close}
                  className="block rounded-xl px-3 py-2.5 text-base font-medium text-ink no-underline hover:bg-soft"
                >
                  {item.label}
                </Link>
              ))}
              <LanguageToggle lang={lang} label={t.language} />
            </div>
            <div className="flex flex-col space-y-3 px-3 pb-3 pt-2">
              <Link
                href={primary.href}
                onClick={close}
                className="flex h-12 items-center justify-center rounded-full bg-brand px-5 text-[15px] font-bold text-white no-underline"
              >
                {primary.label}
              </Link>
              <Link
                href={secondary.href}
                onClick={close}
                className="flex h-12 items-center justify-center rounded-full bg-soft px-5 text-[15px] font-bold text-ink no-underline"
              >
                {secondary.label}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
