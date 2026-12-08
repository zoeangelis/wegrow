"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { switchPath, type Lang } from "./content";
import { CircleFlag } from "./illustrations/flags";

const languages: { code: Lang; short: string; name: string }[] = [
  { code: "en", short: "EN", name: "English" },
  { code: "de", short: "DE", name: "Deutsch" },
];

/** Desktop: "EN" pill from the mockup opening the old project's dropdown. */
export function LanguageDropdown({ lang, label }: { lang: Lang; label: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const path = usePathname() ?? "/";
  const current = languages.find((l) => l.code === lang)!;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`${label}: ${current.name}`}
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 rounded-full border border-line bg-white py-2 pl-2 pr-3 text-sm font-medium text-ink hover:bg-soft"
      >
        <CircleFlag lang={current.code} />
        {current.short}
        <ChevronDown size={14} aria-hidden="true" className={cn("transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <ul className="absolute right-0 top-[calc(100%+8px)] z-50 m-0 w-40 list-none rounded-[14px] border border-line bg-white p-1.5 shadow-xl">
          {languages.map((l) => (
            <li key={l.code}>
              <Link
                href={switchPath(path, l.code)}
                hrefLang={l.code}
                aria-current={l.code === lang ? "true" : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg p-2.5 text-sm font-medium text-ink no-underline hover:bg-soft",
                  l.code === lang && "font-bold",
                )}
              >
                <CircleFlag lang={l.code} size={22} /> {l.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Mobile: the old project's "EN | DE" text toggle. */
export function LanguageToggle({ lang, label }: { lang: Lang; label: string }) {
  const path = usePathname() ?? "/";
  return (
    <div className="flex items-center gap-2 px-3 py-2.5 text-sm font-medium" role="group" aria-label={label}>
      {languages.map((l, i) => (
        <span key={l.code} className="flex items-center gap-2">
          {i > 0 && <span className="text-line" aria-hidden="true">|</span>}
          <Link
            href={switchPath(path, l.code)}
            hrefLang={l.code}
            aria-current={l.code === lang ? "true" : undefined}
            className={cn("flex items-center gap-1.5 no-underline", l.code === lang ? "font-bold text-ink" : "text-muted hover:text-ink")}
          >
            <CircleFlag lang={l.code} />
            {l.short}
          </Link>
        </span>
      ))}
    </div>
  );
}
