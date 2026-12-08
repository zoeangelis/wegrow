"use client";

import { useCallback, useState } from "react";
import { content, videoUrls, type Lang } from "../content";
import { episodeThumbnails } from "../illustrations/episodes";
import { VideoModal } from "../video-modal";
import { PlayIcon } from "./play-icon";

export function Episodes({ lang }: { lang: Lang }) {
  const t = content[lang];
  const [active, setActive] = useState<number | null>(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <>
      <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {t.dreaming.episodes.map((ep, i) => {
          const Thumb = episodeThumbnails[i];
          const num = String(i + 1).padStart(2, "0");
          return (
            <li key={num}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border-[1.5px] border-line bg-white transition-shadow hover:shadow-lg focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-brand">
                <div className="relative">
                  <Thumb label={ep.art} />
                  <span className="absolute bottom-3.5 left-3.5 flex size-[46px] items-center justify-center rounded-full bg-brand transition-transform group-hover:scale-110">
                    <PlayIcon size={20} />
                  </span>
                </div>
                <div className="flex flex-col gap-2.5 px-6 pb-7 pt-[22px]">
                  <span className="text-sm font-bold text-brand">
                    {t.dreaming.episode} {num}
                  </span>
                  <h3 className="m-0 text-[22px] font-extrabold leading-[1.25] tracking-[-0.2px]">
                    {/* The button stretches over the whole card, so the full card is clickable. */}
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      className="border-none bg-transparent p-0 text-left font-[inherit] text-[inherit] leading-[inherit] text-ink after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
                    >
                      {ep.title}
                    </button>
                  </h3>
                  <p className="m-0 text-base leading-[1.55] text-muted">{ep.text}</p>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
      <VideoModal
        url={active === null ? null : videoUrls.episode[lang]}
        title={active === null ? "" : `${t.dreaming.episode} ${active + 1}: ${t.dreaming.episodes[active].title}`}
        closeLabel={t.video.close}
        onClose={close}
      />
    </>
  );
}
