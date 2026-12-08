import Link from "next/link";
import { content, localePath, type Lang } from "../content";
import { DreamingHeroScene } from "../illustrations/scenes";
import { Episodes } from "./episodes";
import { pill } from "../styles";

export function DreamingHero({ lang }: { lang: Lang }) {
  const t = content[lang].dreaming;
  return (
    <section className="mx-auto flex max-w-[1248px] flex-wrap items-center gap-14 px-6 pb-20 pt-10 sm:pt-16">
      <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-[22px]">
        <h1 className="m-0 text-[clamp(36px,5.5vw,76px)] font-extrabold leading-[1.02] tracking-[-1.5px]">{t.title}</h1>
        <p className="m-0 max-w-[520px] text-base leading-[1.6] sm:text-[17px] text-muted">{t.sub}</p>
        <div className="flex flex-wrap gap-3">
          <a href="#episodes" className={`${pill} bg-brand text-white hover:bg-brand-dark`}>
            {t.start}
          </a>
          {/* Placeholder PDFs: replace the files in public/workbooks/ with the real workbook. */}
          <a href={`/workbooks/dreaming-workbook-${lang}.pdf`} download className={`${pill} flex items-center gap-2 bg-soft !px-6 text-ink hover:bg-line`}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M12 4V15M7 10L12 15L17 10M5 19H19" stroke="#1B1830" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {t.workbook}
          </a>
        </div>
      </div>
      <div className="min-w-0 max-w-[540px] flex-[1_1_420px]">
        <DreamingHeroScene label={t.heroArt} />
      </div>
    </section>
  );
}

export function EpisodesSection({ lang }: { lang: Lang }) {
  const t = content[lang].dreaming;
  return (
    <section id="episodes" className="px-6 pb-24 pt-14">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-12 flex flex-col items-center gap-3.5 text-center">
          <h2 className="m-0 text-[clamp(28px,4vw,52px)] font-extrabold leading-[1.08]">{t.episodesTitle}</h2>
          <p className="m-0 max-w-[560px] text-base leading-[1.6] text-muted sm:text-lg">{t.episodesSub}</p>
        </div>
        <Episodes lang={lang} />
      </div>
    </section>
  );
}

export function DoingCta({ lang }: { lang: Lang }) {
  const t = content[lang].dreaming;
  return (
    <section className="bg-sun px-6 py-[72px]">
      <div className="mx-auto flex max-w-[760px] flex-col items-center gap-6 text-center">
        <h2 className="m-0 text-[clamp(28px,4vw,48px)] font-extrabold leading-[1.1]">{t.ctaTitle}</h2>
        <Link href={localePath(lang, "#team")} className={`${pill} !px-7 bg-ink text-white hover:bg-ink/85`}>
          {t.ctaButton}
        </Link>
      </div>
    </section>
  );
}
