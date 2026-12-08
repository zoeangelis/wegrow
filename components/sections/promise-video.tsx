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
  caption,
  playLabel,
  closeLabel,
}: {
  src: string;
  alt: string;
  url: string;
  title: string;
  caption: { title: string; text: string };
  playLabel: string;
  closeLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <figure className="m-0 flex w-full max-w-[800px] flex-col gap-4">
      <div className="relative aspect-video overflow-hidden rounded-3xl">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 848px) 100vw, 800px"
          className="object-cover object-[62%_30%]"
        />
        <button
          type="button"
          aria-label={playLabel}
          onClick={() => setOpen(true)}
          className="absolute left-1/2 top-1/2 flex size-[68px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-none bg-brand transition-transform hover:scale-105"
        >
          <PlayIcon size={30} />
        </button>
      </div>
      <figcaption className="flex flex-col gap-0.5 text-center">
        <span className="text-[15px] font-bold text-ink">{caption.title}</span>
        <span className="text-[15px] text-muted">{caption.text}</span>
      </figcaption>
      <VideoModal url={open ? url : null} title={title} closeLabel={closeLabel} onClose={close} />
    </figure>
  );
}
