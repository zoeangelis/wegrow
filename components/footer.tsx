import Link from "next/link";
import { Brand } from "./brand";
import { content, localePath, type Lang } from "./content";

export function Footer({ lang }: { lang: Lang }) {
  const t = content[lang].footer;
  return (
    <footer className="mx-auto flex w-full max-w-[1248px] flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm">
      <Brand size="sm" />
      <nav className="flex gap-[22px]">
        <Link href={localePath(lang, "/legal")} className="text-ink no-underline hover:text-brand">
          {t.legal}
        </Link>
        <Link href={localePath(lang, "/privacy")} className="text-ink no-underline hover:text-brand">
          {t.privacy}
        </Link>
      </nav>
      <span className="text-subtle">© {new Date().getFullYear()} WeGrow</span>
    </footer>
  );
}
