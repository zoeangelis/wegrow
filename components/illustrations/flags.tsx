import { useId } from "react";
import type { Lang } from "../content";

const INK = "#1B1830";
const RED = "#E5383B";

/** Union Jack, cropped square and simplified for small sizes. */
function UkArt() {
  return (
    <>
      <rect width="60" height="60" fill="#25327F" />
      <path d="M0 0L60 60M60 0L0 60" stroke="#FFFFFF" strokeWidth="12" />
      <path d="M0 0L60 60M60 0L0 60" stroke={RED} strokeWidth="4" />
      <rect x="21" width="18" height="60" fill="#FFFFFF" />
      <rect y="21" width="60" height="18" fill="#FFFFFF" />
      <rect x="25" width="10" height="60" fill={RED} />
      <rect y="25" width="60" height="10" fill={RED} />
    </>
  );
}

/** German tricolour, using the palette's ink and sun yellow. */
function DeArt() {
  return (
    <>
      <rect width="60" height="20" fill={INK} />
      <rect y="20" width="60" height="20" fill={RED} />
      <rect y="40" width="60" height="20" fill="#FFC93C" />
    </>
  );
}

/**
 * Round flag in the blob illustration style: flat colours with the same
 * darker crescent on the right edge the characters have.
 */
export function CircleFlag({ lang, size = 20 }: { lang: Lang; size?: number }) {
  const clip = useId();
  return (
    <svg viewBox="0 0 60 60" width={size} height={size} aria-hidden="true" className="block shrink-0">
      <clipPath id={clip}>
        <circle cx="30" cy="30" r="30" />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        {lang === "en" ? <UkArt /> : <DeArt />}
        <ellipse cx="64" cy="30" rx="16" ry="36" fill={INK} opacity="0.14" />
      </g>
      <circle cx="30" cy="30" r="29" fill="none" stroke={INK} strokeOpacity="0.1" strokeWidth="2" />
    </svg>
  );
}
