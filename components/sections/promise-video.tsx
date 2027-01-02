"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { VideoModal } from "../video-modal";
import { PlayIcon } from "./play-icon";

export function PromiseVideo({
  src,
  alt,
  url,
  title,
  play,
  playAria,
  closeLabel,
}: {
  src: string;
  alt: string;
  url: string;
  title: string;
  /** Visible button text, e.g. "Welcome to WeGrow · 2:18". */
  play: string;
  /** Spoken label, with the duration written out for screen readers. */
  playAria: string;
  closeLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <div className="w-full max-w-[800px]">
      {/* The whole thumbnail plays when clicked. */}
      <button
        type="button"
        aria-label={playAria}
        onClick={() => setOpen(true)}
        className="group relative block aspect-video w-full overflow-hidden rounded-3xl border-none bg-transparent p-0"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 848px) 100vw, 800px"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        {/* Centred, about 70% down: on the sweater, clear of the face and above the hands. */}
        <span className="absolute left-1/2 top-[70%] flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-brand py-1 pl-1 pr-3 text-xs font-bold text-white shadow-lg sm:gap-2.5 sm:py-2 sm:pl-2 sm:pr-5 sm:text-base">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-black/15 sm:size-10">
            <PlayIcon size={14} />
          </span>
          {play}
        </span>
      </button>
      <VideoModal url={open ? url : null} title={title} closeLabel={closeLabel} onClose={close} />
    </div>
  );
}
