import { useId } from "react";
import type { CarType } from "../data/cars";
import { carTypeLabels } from "../data/cars";

interface CarIllustrationProps {
  type: CarType;
  seed?: string;
  className?: string;
}

interface Palette {
  body: string;
  light: string;
  dark: string;
}

const palettes: Palette[] = [
  { body: "#41748f", light: "#7da9c0", dark: "#274d65" },
  { body: "#8a5146", light: "#bd8779", dark: "#5c312b" },
  { body: "#4d6b5f", light: "#87a699", dark: "#304840" },
  { body: "#6f6380", light: "#a49cb3", dark: "#473e56" },
  { body: "#a4772f", light: "#d4aa63", dark: "#6d4c1a" },
  { body: "#526372", light: "#8fa4b4", dark: "#34444f" },
  { body: "#7c3f4e", light: "#bb7b8a", dark: "#4e2631" },
  { body: "#2f4b5e", light: "#6d8da2", dark: "#1b3040" },
];

function hashSeed(seed: string): number {
  let hash = 0;
  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 31 + seed.charCodeAt(index)) % 100000;
  }
  return hash;
}

function Wheel({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#18232e" />
      <circle cx={cx} cy={cy} r={r * 0.66} fill="#d2dbe3" />
      <circle cx={cx} cy={cy} r={r * 0.55} fill="#93a3b2" />
      <g stroke="#eef3f7" strokeWidth="2.2" strokeLinecap="round">
        <path d={`M${cx} ${cy - r * 0.44}V${cy + r * 0.44}`} />
        <path d={`M${cx - r * 0.38} ${cy - r * 0.22}L${cx + r * 0.38} ${cy + r * 0.22}`} />
        <path d={`M${cx - r * 0.38} ${cy + r * 0.22}L${cx + r * 0.38} ${cy - r * 0.22}`} />
      </g>
      <circle cx={cx} cy={cy} r={r * 0.18} fill="#455563" />
      <circle cx={cx} cy={cy} r={r * 0.08} fill="#d7e0e7" />
    </g>
  );
}

function SedanBody({ palette, bodyId, glassId }: { palette: Palette; bodyId: string; glassId: string }) {
  return (
    <>
      <path
        d="M48 147C48 139 54 132 63 129L111 114C127 94 154 82 185 82H249C277 82 301 93 316 112L357 123C367 126 374 134 374 143V153C374 159 370 163 364 163H336A28 28 0 0 0 280 163H150A28 28 0 0 0 94 163H58C51 163 48 159 48 153Z"
        fill={`url(#${bodyId})`}
        stroke={palette.dark}
        strokeWidth="1.5"
      />
      <path d="M126 114H294V120H126Z" fill={palette.dark} opacity="0.35" />
      <path d="M128 111L187 90C189 89 192 88 195 88H207V111Z" fill={`url(#${glassId})`} />
      <path d="M218 88H250C269 88 286 98 297 111H218Z" fill={`url(#${glassId})`} />
      <path d="M211 90V154M126 120H296" stroke={palette.dark} strokeWidth="1.4" opacity="0.6" />
      <path d="M83 143H109" stroke={palette.dark} strokeWidth="2" opacity="0.5" />
      <path d="M318 138H351" stroke={palette.dark} strokeWidth="2" opacity="0.5" />
      <path d="M347 124C355 124 363 129 368 136L354 138C350 133 348 128 347 124Z" fill="#f8e8b4" />
      <path d="M49 138L63 138V146L51 146Z" fill="#d45757" />
      <rect x="194" y="127" width="22" height="5" rx="2.5" fill="#dbe5ec" opacity="0.75" />
      <rect x="242" y="127" width="22" height="5" rx="2.5" fill="#dbe5ec" opacity="0.75" />
      <path d="M56 160H104M319 160H365" stroke="#e6edf2" strokeWidth="2" opacity="0.8" />
    </>
  );
}

function EconomyBody({ palette, bodyId, glassId }: { palette: Palette; bodyId: string; glassId: string }) {
  return (
    <>
      <path
        d="M60 147C60 139 65 133 74 130L110 117C126 96 150 84 178 83H252C276 83 296 93 308 111L350 122C360 125 367 133 367 142V153C367 159 363 163 357 163H329A27 27 0 0 0 275 163H148A27 27 0 0 0 94 163H68C63 163 60 159 60 153Z"
        fill={`url(#${bodyId})`}
        stroke={palette.dark}
        strokeWidth="1.5"
      />
      <path d="M128 114H288V120H128Z" fill={palette.dark} opacity="0.35" />
      <path d="M130 111L179 90C181 89 184 88 187 88H200V111Z" fill={`url(#${glassId})`} />
      <path d="M211 88H250C267 88 283 97 294 111H211Z" fill={`url(#${glassId})`} />
      <path d="M204 90V154M128 120H291" stroke={palette.dark} strokeWidth="1.4" opacity="0.6" />
      <path d="M343 123C351 123 358 128 363 135L350 137C346 132 344 127 343 123Z" fill="#f8e8b4" />
      <path d="M61 138L74 138V146L63 146Z" fill="#d45757" />
      <rect x="192" y="127" width="21" height="5" rx="2.5" fill="#dbe5ec" opacity="0.75" />
      <rect x="238" y="127" width="21" height="5" rx="2.5" fill="#dbe5ec" opacity="0.75" />
      <path d="M70 160H102M313 160H357" stroke="#e6edf2" strokeWidth="2" opacity="0.8" />
    </>
  );
}

function SuvBody({ palette, bodyId, glassId }: { palette: Palette; bodyId: string; glassId: string }) {
  return (
    <>
      <path
        d="M47 146C47 137 53 130 63 127L101 112C116 88 142 75 173 74H258C286 74 310 86 323 107L360 117C372 121 379 130 379 140V153C379 159 375 163 369 163H341A30 30 0 0 0 281 163H146A30 30 0 0 0 86 163H58C51 163 47 159 47 153Z"
        fill={`url(#${bodyId})`}
        stroke={palette.dark}
        strokeWidth="1.5"
      />
      <path d="M121 110H307V117H121Z" fill={palette.dark} opacity="0.38" />
      <path d="M122 110L161 85C164 82 168 81 172 81H208V110Z" fill={`url(#${glassId})`} />
      <path d="M219 81H256C278 81 296 91 307 110H219Z" fill={`url(#${glassId})`} />
      <path d="M214 83V154M121 117H309" stroke={palette.dark} strokeWidth="1.4" opacity="0.62" />
      <path d="M164 73H257" stroke="#d8e0e6" strokeWidth="4" strokeLinecap="round" />
      <path d="M174 73V79M247 73V79" stroke="#d8e0e6" strokeWidth="3" strokeLinecap="round" />
      <path d="M48 147C62 142 82 141 100 143" stroke={palette.dark} strokeWidth="3" fill="none" opacity="0.45" />
      <path d="M326 143C346 140 363 142 375 147" stroke={palette.dark} strokeWidth="3" fill="none" opacity="0.45" />
      <path d="M351 119C361 119 370 125 375 133L359 135C355 129 353 123 351 119Z" fill="#f8e8b4" />
      <path d="M48 136L64 136V145L50 145Z" fill="#d45757" />
      <rect x="196" y="125" width="23" height="5" rx="2.5" fill="#e7eef3" opacity="0.8" />
      <rect x="246" y="125" width="23" height="5" rx="2.5" fill="#e7eef3" opacity="0.8" />
      <path d="M58 160H98M307 160H367" stroke="#d9e2e8" strokeWidth="2.4" opacity="0.8" />
    </>
  );
}

function LuxuryBody({ palette, bodyId, glassId }: { palette: Palette; bodyId: string; glassId: string }) {
  return (
    <>
      <path
        d="M46 149C46 141 52 134 62 130L112 116C132 98 158 88 187 87H251C277 87 298 97 312 113L358 125C370 129 377 137 377 146V153C377 159 373 163 367 163H339A28 28 0 0 0 283 163H150A28 28 0 0 0 94 163H56C50 163 46 159 46 153Z"
        fill={`url(#${bodyId})`}
        stroke={palette.dark}
        strokeWidth="1.5"
      />
      <path d="M121 116H304V122H121Z" fill={palette.dark} opacity="0.4" />
      <path d="M127 112L184 94C187 92 190 91 194 91H207V112Z" fill={`url(#${glassId})`} />
      <path d="M218 91H250C268 91 285 100 297 112H218Z" fill={`url(#${glassId})`} />
      <path d="M213 93V154M121 122H301" stroke={palette.dark} strokeWidth="1.4" opacity="0.65" />
      <path d="M122 117H303" stroke="#d8c7a2" strokeWidth="1.6" opacity="0.9" />
      <path d="M351 125C361 125 369 131 374 139L358 141C354 135 352 129 351 125Z" fill="#fdf3c8" />
      <path d="M47 139H63V148H49Z" fill="#d45757" />
      <path d="M362 143H374" stroke="#d8c7a2" strokeWidth="2.4" />
      <path d="M363 132H376" stroke="#d8c7a2" strokeWidth="2" />
      <rect x="193" y="130" width="24" height="5" rx="2.5" fill="#e9eef2" opacity="0.85" />
      <rect x="243" y="130" width="24" height="5" rx="2.5" fill="#e9eef2" opacity="0.85" />
      <path d="M55 160H100M313 160H366" stroke="#e6edf2" strokeWidth="2" opacity="0.85" />
    </>
  );
}

export function CarIllustration({ type, seed = "arabity", className }: CarIllustrationProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const bodyId = `car-body-${uid}`;
  const glassId = `car-glass-${uid}`;
  const palette = palettes[hashSeed(seed) % palettes.length];

  const wheels =
    type === "SUV"
      ? [
          { cx: 116, cy: 157, r: 29 },
          { cx: 311, cy: 157, r: 29 },
        ]
      : type === "sedan"
        ? [
            { cx: 122, cy: 158, r: 27 },
            { cx: 308, cy: 158, r: 27 },
          ]
        : [
            { cx: 121, cy: 158, r: 26 },
            { cx: 302, cy: 158, r: 26 },
          ];

  return (
    <svg
      viewBox="0 0 420 210"
      className={className ? `car-illustration ${className}` : "car-illustration"}
      role="img"
      aria-label={`رسم توضيحي لسيارة ${carTypeLabels[type]}`}
    >
      <defs>
        <linearGradient id={bodyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={palette.light} />
          <stop offset="55%" stopColor={palette.body} />
          <stop offset="100%" stopColor={palette.dark} />
        </linearGradient>
        <linearGradient id={glassId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#45677d" />
          <stop offset="100%" stopColor="#152a3a" />
        </linearGradient>
      </defs>
      <ellipse cx="211" cy="179" rx="149" ry="11" fill="#0b1c2e" opacity="0.12" />
      {type === "economy" && <EconomyBody palette={palette} bodyId={bodyId} glassId={glassId} />}
      {type === "sedan" && <SedanBody palette={palette} bodyId={bodyId} glassId={glassId} />}
      {type === "SUV" && <SuvBody palette={palette} bodyId={bodyId} glassId={glassId} />}
      {type === "luxury" && <LuxuryBody palette={palette} bodyId={bodyId} glassId={glassId} />}
      {wheels.map((wheel) => (
        <Wheel key={wheel.cx} {...wheel} />
      ))}
    </svg>
  );
}
