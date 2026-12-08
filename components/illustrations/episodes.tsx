import type { ReactNode } from "react";
import { Blob, Glow, Shadow, Sparkle } from "./blobs";

const INK = "#1B1830";

function Frame({ label, bg, children }: { label: string; bg: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 480 270" className="block h-auto w-full" role="img" aria-label={label}>
      <rect width="480" height="270" fill={bg} />
      {children}
    </svg>
  );
}

/** 01: A friend stuck in fog while Zoe has a bright idea. */
function Ep01({ label }: { label: string }) {
  return (
    <Frame label={label} bg="#E4E6FF">
      <path d="M60 60C60 44 76 36 90 42C96 28 120 26 130 40C146 34 162 46 158 62C170 66 170 84 156 86H70C54 86 50 66 60 60Z" fill="#FFFFFF" opacity="0.85" />
      <Shadow cx={118} cy={246} rx={70} ry={9} />
      <Blob kind="tall" x={18} y={64} scale={0.9} eyes="dot" mouth="flat" />
      <Shadow cx={330} cy={246} rx={80} ry={10} />
      <Blob kind="zoe" x={230} y={70} scale={0.95} />
      <Glow cx={410} cy={70} r={18} />
      <Sparkle x={372} y={120} scale={0.8} opacity={0.7} />
      <Sparkle x={440} y={128} scale={0.6} opacity={0.5} />
    </Frame>
  );
}

/** 02: Zoe next to a resume, with her five-year-old self singing. */
function Ep02({ label }: { label: string }) {
  return (
    <Frame label={label} bg="#FFE1CF">
      <g transform="rotate(-6 110 130)">
        <rect x="50" y="60" width="120" height="150" rx="12" fill="#FFFFFF" />
        <rect x="68" y="82" width="40" height="40" rx="20" fill="#F2F0F7" />
        <rect x="68" y="136" width="84" height="8" rx="4" fill="#E6E3EE" />
        <rect x="68" y="154" width="70" height="8" rx="4" fill="#E6E3EE" />
        <rect x="68" y="172" width="78" height="8" rx="4" fill="#E6E3EE" />
      </g>
      <Shadow cx={290} cy={248} rx={70} ry={9} />
      <Blob kind="zoe" x={200} y={80} scale={0.9} />
      <Shadow cx={410} cy={250} rx={38} ry={5} />
      <Blob kind="zoe" x={360} y={158} scale={0.48} eyes="closed" mouth="open" />
      <path d="M420 92V60l22 -6v32" stroke="#FF6B1A" strokeWidth="5" fill="none" strokeLinecap="round" />
      <circle cx="414" cy="94" r="7" fill="#FF6B1A" />
      <circle cx="436" cy="88" r="7" fill="#FF6B1A" />
      <path d="M380 120V100" stroke="#FF6B1A" strokeWidth="4" strokeLinecap="round" />
      <circle cx="375" cy="122" r="6" fill="#FF6B1A" />
    </Frame>
  );
}

/** 03: A big blob lifting a small blob up, next to a growing sprout. */
function Ep03({ label }: { label: string }) {
  return (
    <Frame label={label} bg="#DDF5EC">
      <Shadow cx={200} cy={250} rx={90} ry={12} />
      <Blob kind="round" x={110} y={64} scale={0.95} />
      <Blob
        kind="zoe"
        x={152}
        y={18}
        scale={0.48}
        face={
          <>
            <circle cx="84" cy="100" r="5" fill={INK} />
            <circle cx="120" cy="100" r="5" fill={INK} />
            <ellipse cx="100" cy="127" rx="8" ry="9" fill={INK} />
          </>
        }
      />
      <Shadow cx={388} cy={250} rx={50} ry={6} />
      <path d="M388 250V170" stroke="#1EA383" strokeWidth="6" strokeLinecap="round" />
      <path d="M388 196C360 196 346 176 350 156C374 156 388 172 388 196Z" fill="#2EC4A0" />
      <path d="M388 180C412 180 428 160 424 136C398 138 388 156 388 180Z" fill="#2EC4A0" />
      <Sparkle x={80} y={70} scale={0.8} opacity={0.6} />
      <Sparkle x={420} y={90} scale={0.7} opacity={0.8} />
    </Frame>
  );
}

/** 04: Zoe looking at a list of clues through a magnifying glass. */
function Ep04({ label }: { label: string }) {
  const clues: [string, number, number][] = [
    ["#FF6B1A", 88, 88],
    ["#7F86F5", 116, 70],
    ["#2EC4A0", 144, 92],
    ["#FF8FB8", 172, 60],
    ["#FF7A55", 200, 80],
  ];
  return (
    <Frame label={label} bg="#FFF1C2">
      <rect x="260" y="56" width="150" height="180" rx="14" fill="#FFFFFF" />
      {clues.map(([color, cy, w]) => (
        <g key={cy}>
          <circle cx="284" cy={cy} r="6" fill={color} />
          <rect x="298" y={cy - 4} width={w} height="8" rx="4" fill="#E6E3EE" />
        </g>
      ))}
      <Shadow cx={140} cy={248} rx={80} ry={10} />
      <Blob kind="zoe" x={40} y={70} scale={0.95} eyes="dot" />
      <circle cx="250" cy="128" r="34" fill="#FFFFFF" fillOpacity="0.35" stroke={INK} strokeWidth="8" />
      <path d="M224 154L196 182" stroke={INK} strokeWidth="12" strokeLinecap="round" />
      <Sparkle x={440} y={60} scale={0.7} opacity={0.7} />
    </Frame>
  );
}

/** 05: A target with an arrow in the centre and a calendar date. */
function Ep05({ label }: { label: string }) {
  return (
    <Frame label={label} bg="#FFE1EC">
      <circle cx="340" cy="128" r="84" fill="#FFFFFF" />
      <circle cx="340" cy="128" r="60" fill="#FF8FB8" />
      <circle cx="340" cy="128" r="38" fill="#FFFFFF" />
      <circle cx="340" cy="128" r="16" fill="#FF6B1A" />
      <path d="M340 128L420 60" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <path d="M420 60l-4 -22l20 -2M420 60l22 -4l-2 20" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Shadow cx={130} cy={250} rx={80} ry={10} />
      <Blob kind="dome" x={30} y={50} />
      <rect x="196" y="40" width="64" height="64" rx="10" fill="#FFFFFF" />
      <rect x="196" y="40" width="64" height="18" rx="9" fill="#FF6B1A" />
      <rect x="196" y="50" width="64" height="8" fill="#FF6B1A" />
      <text x="228" y="92" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="28" fill={INK}>
        30
      </text>
    </Frame>
  );
}

/** 06: A blob letting off steam next to a timer. */
function Ep06({ label }: { label: string }) {
  return (
    <Frame label={label} bg="#E9E4FF">
      <path d="M160 70C150 50 170 30 190 40C196 20 228 20 232 42C252 36 266 56 254 70Z" fill="#FFFFFF" opacity="0.9" />
      <path d="M176 92q8 -10 0 -20M210 94q8 -10 0 -20M242 92q8 -10 0 -20" stroke="#FFFFFF" strokeWidth="6" fill="none" strokeLinecap="round" />
      <Shadow cx={210} cy={250} rx={84} ry={11} />
      <Blob kind="square" x={110} y={52} eyes="closed" mouth="open" />
      <circle cx="390" cy="150" r="50" fill="#FFFFFF" />
      <circle cx="390" cy="150" r="38" fill="none" stroke="#E6E3EE" strokeWidth="6" />
      <path d="M390 150V122M390 150L408 160" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <rect x="380" y="88" width="20" height="14" rx="4" fill="#FF6B1A" />
      <Sparkle x={320} y={70} scale={0.7} opacity={0.6} />
    </Frame>
  );
}

/** 07: The whole crew together walking toward a flag. */
function Ep07({ label }: { label: string }) {
  return (
    <Frame label={label} bg="#FFE7C7">
      <path d="M0 270C120 240 260 200 420 110" stroke="#FFFFFF" strokeWidth="22" strokeLinecap="round" fill="none" opacity="0.7" />
      <path d="M420 110V44" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <path d="M420 44L460 58L420 72Z" fill="#FF6B1A" />
      <Shadow cx={60} cy={254} rx={36} ry={5} />
      <Blob kind="tall" x={14} y={140} scale={0.48} />
      <Shadow cx={130} cy={254} rx={44} ry={6} />
      <Blob kind="dome" x={82} y={146} scale={0.5} />
      <Shadow cx={215} cy={256} rx={50} ry={6} />
      <Blob kind="zoe" x={158} y={120} scale={0.58} />
      <Shadow cx={300} cy={254} rx={44} ry={6} />
      <Blob kind="round" x={252} y={150} scale={0.5} eyes="dot" />
      <Shadow cx={375} cy={254} rx={40} ry={5} />
      <Blob kind="square" x={330} y={158} scale={0.46} eyes="dot" />
      <Sparkle x={330} y={70} scale={0.7} opacity={0.7} />
      <Sparkle x={60} y={90} scale={0.6} opacity={0.5} />
    </Frame>
  );
}

export const episodeThumbnails = [Ep01, Ep02, Ep03, Ep04, Ep05, Ep06, Ep07];
