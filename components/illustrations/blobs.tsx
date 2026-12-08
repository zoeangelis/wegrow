import { useId, type ReactNode } from "react";

/**
 * The WeGrow blob characters. Paths and colours are copied from the design
 * mockups. Each character is drawn in its own 200×~210 coordinate space and is
 * placed with x/y/scale, like the mockup's `translate(x y) scale(s)`.
 */

const INK = "#1B1830";

type Character = {
  body: string;
  shade: string;
  fill: string;
  shadeFill: string;
  /** y coordinate of the eye line in the character's own space */
  eyeY: number;
};

export const characters = {
  /** Tall violet friend */
  tall: {
    body: "M100 12C134 12 146 44 146 80V170C146 190 132 200 100 200S54 190 54 170V80C54 44 66 12 100 12Z",
    shade: "M128 20C140 32 146 54 146 80V170C146 190 132 200 100 200C122 194 132 182 132 166V76C132 52 132 34 128 20Z",
    fill: "#7F86F5",
    shadeFill: "#5F66D8",
    eyeY: 76,
  },
  /** Round coral friend */
  round: {
    body: "M100 50C148 50 176 86 176 130C176 176 144 204 100 204S24 176 24 130C24 86 52 50 100 50Z",
    shade: "M150 66C168 82 176 104 176 130C176 176 144 204 100 204C140 192 158 166 158 128C158 100 154 80 150 66Z",
    fill: "#FF7A55",
    shadeFill: "#E25A38",
    eyeY: 124,
  },
  /** Pink dome (Lu) */
  dome: {
    body: "M14 200C14 132 54 92 100 92S186 132 186 200Z",
    shade: "M150 108C174 126 186 160 186 200H160C162 160 158 130 150 108Z",
    fill: "#FF8FB8",
    shadeFill: "#E86E9A",
    eyeY: 150,
  },
  /** Teal square friend */
  square: {
    body: "M60 52H140C160 52 170 62 170 82V176C170 194 160 202 140 202H60C40 202 30 194 30 176V82C30 62 40 52 60 52Z",
    shade: "M152 54C164 60 170 70 170 82V176C170 194 160 202 140 202H128C146 198 154 188 154 172V78C154 68 154 60 152 54Z",
    fill: "#2EC4A0",
    shadeFill: "#1EA383",
    eyeY: 112,
  },
  /** Zoe, the yellow blob */
  zoe: {
    body: "M100 26C142 26 168 64 170 112C172 164 160 196 100 196S28 164 30 112C32 64 58 26 100 26Z",
    shade: "M150 44C164 62 170 86 170 112C172 164 160 196 100 196C140 186 156 160 156 116C156 86 154 62 150 44Z",
    fill: "#FFC93C",
    shadeFill: "#F2A21F",
    eyeY: 104,
  },
} satisfies Record<string, Character>;

export type CharacterKind = keyof typeof characters;
/** happy = smiling arcs, closed = dreamy lowered lids, dot = open round eyes */
export type Eyes = "happy" | "closed" | "dot";
export type Mouth = "smile" | "flat" | "open";

const stroke = {
  stroke: INK,
  strokeWidth: 5,
  strokeLinecap: "round" as const,
  fill: "none",
};

function EyesShape({ type, y }: { type: Eyes; y: number }) {
  if (type === "dot") {
    return (
      <>
        <circle cx="82" cy={y} r="5" fill={INK} />
        <circle cx="118" cy={y} r="5" fill={INK} />
      </>
    );
  }
  const dy = type === "happy" ? -8 : 7;
  return (
    <path
      d={`M74 ${y}Q82 ${y + dy} 90 ${y}M110 ${y}Q118 ${y + dy} 126 ${y}`}
      {...stroke}
    />
  );
}

function MouthShape({ type, y }: { type: Mouth; y: number }) {
  if (type === "open") {
    return <ellipse cx="100" cy={y + 23} rx="8" ry="9" fill={INK} />;
  }
  if (type === "flat") {
    return <path d={`M93 ${y + 22}H107`} stroke={INK} strokeWidth="5" strokeLinecap="round" />;
  }
  return <path d={`M92 ${y + 20}Q100 ${y + 27} 108 ${y + 20}`} {...stroke} />;
}

export function Blob({
  kind,
  x = 0,
  y = 0,
  scale = 1,
  eyes = "happy",
  mouth = "smile",
  face,
}: {
  kind: CharacterKind;
  x?: number;
  y?: number;
  scale?: number;
  eyes?: Eyes;
  mouth?: Mouth;
  /** Replaces the preset eyes and mouth for one-off expressions. */
  face?: ReactNode;
}) {
  const c = characters[kind];
  const clipId = useId();
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <clipPath id={clipId}>
        <path d={c.body} />
      </clipPath>
      <path d={c.body} fill={c.fill} />
      <path d={c.shade} fill={c.shadeFill} clipPath={`url(#${clipId})`} />
      {face ?? (
        <>
          <EyesShape type={eyes} y={c.eyeY} />
          <MouthShape type={mouth} y={c.eyeY} />
        </>
      )}
    </g>
  );
}

/** Soft ground shadow under a character. */
export function Shadow({
  cx,
  cy,
  rx,
  ry,
  opacity = 0.08,
}: {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  opacity?: number;
}) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={INK} opacity={opacity} />;
}

/**
 * Four-point twinkle star. `centered` stars are drawn around (x, y), as in the
 * Dreaming page. The larger homepage stars start at their top point.
 * Pass `twinkle` (1–4) to animate it with the matching delay.
 */
export function Sparkle({
  x,
  y,
  scale = 1,
  opacity,
  twinkle,
  variant = "centered",
}: {
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
  twinkle?: 1 | 2 | 3 | 4;
  variant?: "centered" | "large";
}) {
  const path =
    variant === "large" ? (
      <path
        d={`M${x} ${y}l5 12l12 5l-12 5l-5 12l-5 -12l-12 -5l12 -5Z`}
        fill="#FF6B1A"
        opacity={opacity}
      />
    ) : (
      <path
        transform={`translate(${x} ${y}) scale(${scale})`}
        d="M0 -14l4 10l10 4l-10 4l-4 10l-4 -10l-10 -4l10 -4Z"
        fill="#FF6B1A"
        opacity={opacity}
      />
    );
  // The animation sets `transform`, so it goes on a wrapper group to keep the
  // path's own translate/scale.
  return twinkle ? <g className={`wg-tw wg-t${twinkle}`}>{path}</g> : path;
}

/** The pale sun / bright idea glow: one solid disc and three faint halos. */
export function Glow({ cx, cy, r, twinkle }: { cx: number; cy: number; r: number; twinkle?: 1 | 2 | 3 | 4 }) {
  const rings = [
    [2.6, 0.08],
    [1.9, 0.12],
    [1.4, 0.2],
    [1, 1],
  ] as const;
  const circles = rings.map(([k, o]) => (
    <circle key={k} cx={cx} cy={cy} r={+(r * k).toFixed(1)} fill="#FFF3C4" opacity={o} />
  ));
  return twinkle ? <g className={`wg-tw wg-t${twinkle}`}>{circles}</g> : <>{circles}</>;
}

/** Wraps a character in the slow floating animation. */
export function Bob({ delay, children }: { delay: 1 | 2 | 3 | 4 | 5; children: ReactNode }) {
  return <g className={`wg-bob wg-b${delay}`}>{children}</g>;
}
