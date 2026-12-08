import { Blob, Bob, Glow, Shadow, Sparkle } from "./blobs";

type Labelled = { label: string };

/** Homepage hero: the five friends standing together. */
export function TeamScene({ label }: Labelled) {
  return (
    <svg viewBox="0 0 1000 300" className="block h-auto w-full" role="img" aria-label={label}>
      <Shadow cx={160} cy={264} rx={62} ry={8} opacity={0.07} />
      <Bob delay={1}>
        <Blob kind="tall" x={60} y={60} />
      </Bob>
      <Shadow cx={302} cy={283} rx={57} ry={7} opacity={0.07} />
      <Bob delay={2}>
        <Blob kind="round" x={210} y={95} scale={0.92} eyes="dot" />
      </Bob>
      <Shadow cx={655} cy={279} rx={59} ry={8} opacity={0.07} />
      <Bob delay={3}>
        <Blob kind="dome" x={560} y={85} scale={0.95} />
      </Bob>
      <Shadow cx={820} cy={264} rx={62} ry={8} opacity={0.07} />
      <Bob delay={4}>
        <Blob kind="square" x={720} y={60} eyes="dot" />
      </Bob>
      <Shadow cx={500} cy={275} rx={74} ry={10} opacity={0.07} />
      <Bob delay={5}>
        <Blob kind="zoe" x={380} y={30} scale={1.2} />
      </Bob>
      <Sparkle variant="large" x={370} y={40} opacity={0.9} twinkle={1} />
      <Sparkle variant="large" x={640} y={60} opacity={0.6} twinkle={2} />
      <Sparkle variant="large" x={80} y={84} opacity={0.5} twinkle={3} />
      <Sparkle variant="large" x={900} y={90} opacity={0.7} twinkle={4} />
    </svg>
  );
}

const cardSvg = "block h-full w-full";

/** How it works, card 1: Zoe dreaming under a soft sun. */
export function HowDreaming({ label }: Labelled) {
  return (
    <svg viewBox="0 0 300 220" className={cardSvg} preserveAspectRatio="xMidYMax meet" role="img" aria-label={label}>
      <Blob kind="zoe" x={70} y={20} eyes="closed" />
      <Glow cx={240} cy={50} r={16} />
    </svg>
  );
}

/** How it works, card 2: Zoe with two crew members. */
export function HowDoing({ label }: Labelled) {
  return (
    <svg viewBox="0 0 300 220" className={cardSvg} preserveAspectRatio="xMidYMax meet" role="img" aria-label={label}>
      <Blob kind="tall" x={0} y={40} scale={0.85} />
      <Blob kind="square" x={150} y={30} scale={0.9} />
      <Blob kind="zoe" x={70} y={20} />
    </svg>
  );
}

/** How it works, card 3: Lu walking toward a flag. */
export function HowNext({ label }: Labelled) {
  return (
    <svg viewBox="0 0 300 220" className={cardSvg} preserveAspectRatio="xMidYMax meet" role="img" aria-label={label}>
      <path d="M0 220C80 200 170 140 250 70" stroke="#FFFFFF" strokeWidth="16" strokeLinecap="round" fill="none" opacity="0.7" />
      <path d="M250 70V30" stroke="#1B1830" strokeWidth="5" />
      <path d="M250 30L280 40L250 50Z" fill="#FF6B1A" />
      <Blob kind="dome" x={20} y={40} scale={0.9} />
    </svg>
  );
}

/** Dreaming page hero: Zoe dreaming with her workbook. */
export function DreamingHeroScene({ label }: Labelled) {
  return (
    <svg viewBox="0 0 520 420" className="block h-auto w-full" role="img" aria-label={label}>
      <rect width="520" height="420" rx="32" fill="#FFE1CF" />
      <Glow cx={400} cy={96} r={26} twinkle={1} />
      <Shadow cx={250} cy={372} rx={110} ry={14} />
      <Bob delay={1}>
        <Blob kind="zoe" x={120} y={70} scale={1.35} eyes="closed" />
      </Bob>
      <g transform="translate(190 300) rotate(-4)">
        <path d="M0 0Q60 -14 120 0V70Q60 56 0 70Z" fill="#FFFFFF" />
        <path d="M60 -7V63" stroke="#E6E3EE" strokeWidth="3" />
        <rect x="14" y="14" width="34" height="6" rx="3" fill="#E6E3EE" />
        <rect x="14" y="28" width="28" height="6" rx="3" fill="#E6E3EE" />
        <rect x="72" y="14" width="34" height="6" rx="3" fill="#FF6B1A" />
        <rect x="72" y="28" width="26" height="6" rx="3" fill="#E6E3EE" />
      </g>
      <Sparkle x={90} y={110} scale={1.1} opacity={0.8} twinkle={2} />
      <Sparkle x={450} y={220} scale={0.9} opacity={0.6} twinkle={3} />
      <Sparkle x={320} y={50} scale={0.7} opacity={0.7} twinkle={4} />
    </svg>
  );
}
