import Link from "next/link";
import { content, localePath, videoUrls, type Lang } from "../content";
import { HowDoing, HowDreaming, HowNext, TeamScene } from "../illustrations/scenes";
import { PromiseVideo } from "./promise-video";
import { TeamForm } from "./team-form";
import { pill } from "../styles";


export function HomeHero({ lang }: { lang: Lang }) {
  const t = content[lang];
  return (
    <>
      <section className="mx-auto flex max-w-[948px] flex-col items-center gap-[22px] px-6 pb-12 pt-12 text-center sm:pt-[72px]">
        <h1 className="m-0 text-[clamp(36px,6vw,80px)] font-extrabold leading-[1.02] tracking-[-1.5px]">{t.home.hero}</h1>
        <p className="m-0 max-w-[600px] text-base leading-[1.6] sm:text-[17px] text-muted">{t.home.sub}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href={localePath(lang, "/dreaming")} className={`${pill} bg-brand text-white hover:bg-brand-dark`}>
            {t.ctaIntro}
          </Link>
          <Link href={localePath(lang, "#team")} className={`${pill} bg-soft text-ink hover:bg-line`}>
            {t.ctaJoin}
          </Link>
        </div>
      </section>
      <section className="mx-auto max-w-[1048px] px-6 pb-20 pt-6">
        <TeamScene label={t.home.teamScene} />
      </section>
    </>
  );
}

export function PromiseSection({ lang }: { lang: Lang }) {
  const t = content[lang];
  return (
    <section className="bg-paper px-6 py-16 text-ink sm:py-[88px]">
      <div className="mx-auto flex max-w-[1040px] flex-col items-center gap-9 text-center">
        <h2 className="m-0 text-[clamp(28px,4vw,52px)] font-extrabold leading-[1.08]">
          {/* Each sentence starts its own line; balance keeps either from leaving an orphan word. */}
          <span className="block [text-wrap:balance]">{t.home.promise[0]}</span>
          <span className="block [text-wrap:balance]">{t.home.promise[1]}</span>
        </h2>
        <PromiseVideo
          src="/video-thumbnail.jpg"
          alt={t.home.thumbAlt}
          url={videoUrls.trailer[lang]}
          title={t.home.trailer}
          caption={t.home.trailerCaption}
          playLabel={t.video.play}
          closeLabel={t.video.close}
        />
      </div>
    </section>
  );
}

const howArt = [HowDreaming, HowDoing, HowNext];
const howTint = ["bg-tint-peach", "bg-tint-lilac", "bg-tint-pink"];
const howHref = ["/dreaming", "#team", ""];

export function HowItWorks({ lang }: { lang: Lang }) {
  const t = content[lang].home;
  return (
    <section id="how" className="mx-auto flex max-w-[1248px] flex-col gap-8 px-6 py-16 sm:py-20">
      <h2 className="m-0 text-center text-[clamp(28px,4vw,48px)] font-extrabold">{t.how}</h2>
      <div className="flex flex-wrap gap-[22px]">
        {t.cards.map((card, i) => {
          const Art = howArt[i];
          return (
            <article
              key={card.title}
              className="flex min-w-0 flex-[1_1_339px] flex-col gap-3.5 rounded-[28px] border-[1.5px] border-line bg-white p-7"
            >
              <div className={`flex h-[190px] items-end justify-center overflow-hidden rounded-[20px] px-[18px] pt-[18px] ${howTint[i]}`}>
                <Art label={card.art} />
              </div>
              <h3 className="m-0 text-2xl font-extrabold">{card.title}</h3>
              <p className="m-0 text-base leading-[1.55] text-muted">{card.text}</p>
              {card.link && (
                <Link href={localePath(lang, howHref[i])} className="text-[15px] font-bold text-brand no-underline hover:text-brand-dark">
                  {card.link} →
                </Link>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function FindYourTeam({ lang }: { lang: Lang }) {
  const t = content[lang].form;
  return (
    <section id="team" className="bg-sun px-6 py-16 sm:py-20">
      <div className="mx-auto flex max-w-[1100px] flex-wrap items-start gap-10">
        <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-4">
          <h2 className="m-0 text-[clamp(28px,4vw,48px)] font-extrabold">{t.title}</h2>
          <p className="m-0 text-base leading-[1.6] text-muted">{t.text}</p>
        </div>
        <TeamForm lang={lang} />
      </div>
    </section>
  );
}
