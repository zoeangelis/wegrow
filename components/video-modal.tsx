"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

function toEmbed(url: string) {
  const id = url.match(/[?&]v=([^&]+)/)?.[1] ?? url.split("/").pop();
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`;
}

/** YouTube lightbox, ported from the old project. Closes on Esc or backdrop click. */
export function VideoModal({
  url,
  title,
  closeLabel,
  onClose,
}: {
  url: string | null;
  title: string;
  closeLabel: string;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!url) return;
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      opener?.focus();
    };
  }, [url, onClose]);

  if (!url) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-5"
      onClick={onClose}
    >
      <div className="relative aspect-video w-full max-w-4xl overflow-hidden rounded-xl bg-black" onClick={(e) => e.stopPropagation()}>
        <button
          ref={closeRef}
          type="button"
          aria-label={closeLabel}
          onClick={onClose}
          className="absolute right-3 top-3 z-10 rounded-full bg-white p-2 text-ink"
        >
          <X aria-hidden="true" />
        </button>
        <iframe className="h-full w-full border-0" src={toEmbed(url)} title={title} allow="autoplay; fullscreen; encrypted-media" allowFullScreen />
      </div>
    </div>
  );
}
