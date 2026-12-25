import type { ReactNode } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import type { WorldGame } from "@/data/world";

const MEKIK_COLORS = {
  N: "var(--mekik-navy)",
  R: "var(--mekik-red)",
  Y: "var(--mekik-yellow)",
  C: "var(--mekik-cream)",
} as const;

// 11x7 Anadolu göz/baklava motifi: alt 5 sıra sabit, üst 2 sıra mekikle ilmek ilmek dokunur.
const MEKIK_ROWS = [
  "NNNNNNNNNNN",
  "YRYRYRYRYRY",
  "NNNNRRRNNNN",
  "NNNRRCRRNNN",
  "NNRRCYCRRNN",
  "NNNRRCRRNNN",
  "NNNNRRRNNNN",
] as const;

const MEKIK_GUIDE_ROWS = [
  "NRYRNYNRYRN",
  "NNNNRRRNNNN",
] as const;

const MEKIK_WARPS = Array.from({ length: 19 }, (_, i) => 306 + i * 6);

const GY_STARS = [
  [210, 4, 1, .28], [248, 18, 1.1, .35], [276, 6, 1.2, .45], [298, 22, 1, .4],
  [336, 4, 1.1, .5], [354, 12, 1, .36], [398, 6, 1.2, .52], [418, 18, 1.1, .44],
  [432, 8, 1, .38], [286, 60, 1, .32], [344, 56, 1, .38], [404, 72, 1, .35],
] as const;

const GY_WINDOWS = [
  [272, 92, "var(--gy-gold)", .55], [278, 98, "var(--gy-cream)", .48],
  [290, 86, "var(--gy-gold)", .65], [296, 94, "var(--gy-cream)", .5], [290, 102, "var(--gy-gold)", .55],
  [310, 90, "var(--gy-cream)", .6], [316, 98, "var(--gy-gold)", .72], [322, 92, "var(--gy-gold)", .52],
  [336, 84, "var(--gy-gold)", .75], [342, 90, "var(--gy-cream)", .6], [336, 98, "var(--gy-cream)", .55], [344, 102, "var(--gy-gold)", .68],
  [358, 92, "var(--gy-gold)", .62], [364, 98, "var(--gy-cream)", .5], [372, 88, "var(--gy-gold)", .78], [378, 96, "var(--gy-cream)", .65],
  [392, 82, "var(--gy-gold)", .74], [398, 90, "var(--gy-cream)", .58], [392, 98, "var(--gy-gold)", .62], [400, 104, "var(--gy-cream)", .5],
  [416, 90, "var(--gy-gold)", .7], [422, 96, "var(--gy-cream)", .62], [428, 86, "var(--gy-gold)", .66], [430, 100, "var(--gy-cream)", .55],
] as const;

const round1 = (n: number) => Math.round(n * 10) / 10;

function burstPoints(count: number, rIn: number, rOut: number, rDot: number) {
  return Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2;
    const c = Math.cos(a);
    const s = Math.sin(a);
    return {
      x1: round1(c * rIn), y1: round1(s * rIn),
      x2: round1(c * rOut), y2: round1(s * rOut),
      dx: round1(c * rDot), dy: round1(s * rDot),
    };
  });
}

const BURST_GOLD = burstPoints(12, 5, 25, 29);
const BURST_TURQUOISE = burstPoints(10, 4, 18, 21.5);
const BURST_CORAL = burstPoints(10, 4, 17, 20.5);

function mekikWaveClass(row: number, col: number) {
  if (row === 5) return `mekik-stitch mekik-w${col < 4 ? 1 : col < 7 ? 2 : 3}`;
  if (row === 6) return `mekik-stitch mekik-w${col > 6 ? 4 : col > 3 ? 5 : 6}`;
  return undefined;
}

// Kartın zemini logodaki dünyanın devamı: İkiz Kum'da kavanozdan dökülen kum, Kum Atölyesi'nde denizin dibi, Mekik'te tezgâhta kilim, Gece Yarısı'nda şehir üstünde fişekler.
const scenes: Record<WorldGame["id"], (grain: string) => ReactNode> = {
  ikizkum: grain => <>
    <rect y="-16" width="440" height="144" fill="#7d2f48" />
    <circle cx="372" cy="36" r="52" fill="#96425c" />
    <path d="M0 84C80 58 150 104 236 80S372 56 440 78V128H0Z" fill="#8a3a53" />
    <path d="M0 116C90 92 150 124 240 106S380 96 440 108V128H0Z" fill="#97465f" />
    <path d="M404 72h36v16h-48v-8h12Z" fill="#f2543f" />
    <path d="M380 88h60v16h-72v-8h12Z" fill="#ffc631" />
    <path d="M356 104h84v24H332v-8h12v-8h12Z" fill="#3d8df5" />
    <path d="M440 72h-36v8h-12v8h-12v8h-12v8h-12v8h-12v8h-12v8H440Z" fill={`url(#${grain})`} />
  </>,
  kumatolyesi: grain => <>
    <rect y="-16" width="440" height="144" fill="#17647f" />
    <path d="M0-4q28-12 56 0t56 0 56 0 56 0 56 0 56 0 56 0 56 0" fill="none" stroke="#7fd0e2" strokeOpacity=".28" strokeWidth="3" />
    <g fill="none" stroke="#bfe9f2" strokeOpacity=".7" strokeWidth="2"><circle cx="428" cy="46" r="5" /><circle cx="433" cy="32" r="3" /></g>
    <path d="M396 128c-14-26-6-46 0-66 8 22 14 42 4 66ZM416 128c-10-20-4-36 4-52 6 18 10 34 2 52Z" fill="#3aa26b" />
    <path d="M440 128V98C412 90 384 100 356 108S304 122 272 128Z" fill="#ecca8a" />
    <path d="M440 128V98C412 90 384 100 356 108S304 122 272 128Z" fill={`url(#${grain})`} />
    <path d="m418 106 3 5 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1Z" fill="#d9553f" />
  </>,
  mekik: id => <>
    <defs>
      <linearGradient id={`${id}-wall`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="var(--mekik-bg-top)" />
        <stop offset="55%" stopColor="var(--mekik-bg)" />
        <stop offset="100%" stopColor="var(--mekik-bg-deep)" />
      </linearGradient>
      <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="var(--mekik-glow)" stopOpacity=".16" />
        <stop offset="100%" stopColor="var(--mekik-glow)" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-wood-v`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="var(--mekik-wood)" />
        <stop offset="28%" stopColor="var(--mekik-wood-light)" />
        <stop offset="65%" stopColor="var(--mekik-wood)" />
        <stop offset="100%" stopColor="var(--mekik-wood-dark)" />
      </linearGradient>
      <linearGradient id={`${id}-wood-h`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="var(--mekik-wood-light)" />
        <stop offset="45%" stopColor="var(--mekik-wood)" />
        <stop offset="100%" stopColor="var(--mekik-wood-dark)" />
      </linearGradient>
      <pattern id={`${id}-weft`} width="10" height="3" patternUnits="userSpaceOnUse">
        <rect width="10" height="1" fill="#fff" fillOpacity=".12" />
        <rect y="2" width="10" height="1" fill="#1a0710" fillOpacity=".24" />
        <rect width="1" height="3" fill="#1a0710" fillOpacity=".2" />
      </pattern>
    </defs>
    <rect y="-16" width="440" height="144" fill={`url(#${id}-wall)`} />
    <circle cx="360" cy="48" r="112" fill={`url(#${id}-glow)`} />
    <g className="mekik-loom">
      <rect x="292" y="-12" width="138" height="140" rx="6" fill="var(--mekik-shadow)" fillOpacity=".32" />
      <rect x="301" y="-2" width="118" height="122" fill="var(--mekik-shadow)" fillOpacity=".34" />
      <g stroke="var(--mekik-warp)" strokeOpacity=".38" strokeWidth="1">
        {MEKIK_WARPS.map(x => <line key={x} x1={x} y1="-4" x2={x} y2="122" />)}
      </g>
      <g opacity=".18">
        {MEKIK_GUIDE_ROWS.map((row, ri) => [...row].map((code, ci) => (
          <rect key={`g-${ri}-${ci}`} x={305 + ci * 10} y={46 - ri * 9} width="10" height="9" fill={MEKIK_COLORS[code as keyof typeof MEKIK_COLORS]} />
        )))}
      </g>
      <g>
        {MEKIK_ROWS.map((row, ri) => [...row].map((code, ci) => (
          <rect key={`r-${ri}-${ci}`} className={mekikWaveClass(ri, ci)} x={305 + ci * 10} y={109 - ri * 9} width="10.4" height="9.4" fill={MEKIK_COLORS[code as keyof typeof MEKIK_COLORS]} />
        )))}
        <rect x="305" y="55" width="110" height="63" fill={`url(#${id}-weft)`} />
      </g>
      <rect x="291" y="-16" width="9" height="144" rx="3" fill={`url(#${id}-wood-v)`} />
      <rect x="420" y="-16" width="9" height="144" rx="3" fill={`url(#${id}-wood-v)`} />
      <rect x="285" y="-10" width="150" height="10" rx="4" fill={`url(#${id}-wood-h)`} />
      <rect x="285" y="118" width="150" height="10" rx="4" fill={`url(#${id}-wood-h)`} />
      <g transform="translate(360 56)">
        <g className="mekik-shuttle">
          <path d="M-30 3C-24-6-17-8 0-8S24-6 30 3C24 12 17 14 0 14S-24 12-30 3Z" fill="var(--mekik-shadow)" fillOpacity=".38" />
          <path d="M-30 0C-24-9-17-11 0-11S24-9 30 0C24 9 17 11 0 11S-24 9-30 0Z" fill={`url(#${id}-wood-h)`} />
          <rect x="-16" y="-7" width="32" height="14" rx="5" fill="var(--mekik-wood-deep)" />
          <rect x="-13" y="-5" width="26" height="10" rx="3.5" fill="var(--mekik-red)" />
          <path d="M-9-5-6 5M-4-5-1 5M1-5 4 5M6-5 9 5" stroke="var(--mekik-wood-deep)" strokeOpacity=".35" strokeWidth="1.2" />
          <rect x="-12" y="-4" width="24" height="2.4" rx="1.2" fill="#fff" fillOpacity=".22" />
        </g>
      </g>
    </g>
  </>,
  geceyarisi: id => <>
    <defs>
      <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="var(--gy-sky-top)" />
        <stop offset="56%" stopColor="var(--gy-sky-mid)" />
        <stop offset="82%" stopColor="var(--gy-sky-horizon)" />
        <stop offset="90%" stopColor="var(--gy-sky-glow)" />
        <stop offset="100%" stopColor="var(--gy-water)" />
      </linearGradient>
      <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="var(--gy-gold)" stopOpacity=".16" />
        <stop offset="100%" stopColor="var(--gy-gold)" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect y="-16" width="440" height="144" fill={`url(#${id}-sky)`} />
    <circle cx="364" cy="34" r="112" fill={`url(#${id}-glow)`} />
    <g fill="var(--gy-cream)">
      {GY_STARS.map(([cx, cy, r, op], i) => <circle key={i} cx={cx} cy={cy} r={r} fillOpacity={op} />)}
    </g>
    <g className="gy-place-1">
      <g className="gy-burst gy-burst-1">
        <circle r="32" fill="var(--gy-gold)" fillOpacity=".14" />
        {BURST_GOLD.map((pt, i) => <g key={i}>
          <line x1={pt.x1} y1={pt.y1} x2={pt.x2} y2={pt.y2} stroke="var(--gy-gold)" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx={pt.dx} cy={pt.dy} r="1.4" fill="var(--gy-cream)" />
        </g>)}
        <circle r="2.8" fill="var(--gy-cream)" />
      </g>
    </g>
    <g className="gy-place-2">
      <g className="gy-burst gy-burst-2">
        <circle r="24" fill="var(--gy-turquoise)" fillOpacity=".14" />
        {BURST_TURQUOISE.map((pt, i) => <g key={i}>
          <line x1={pt.x1} y1={pt.y1} x2={pt.x2} y2={pt.y2} stroke="var(--gy-turquoise)" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx={pt.dx} cy={pt.dy} r="1.2" fill="var(--gy-cream)" />
        </g>)}
        <circle r="2.2" fill="var(--gy-cream)" />
      </g>
    </g>
    <g className="gy-place-3">
      <g className="gy-burst gy-burst-3">
        <circle r="22" fill="var(--gy-coral)" fillOpacity=".14" />
        {BURST_CORAL.map((pt, i) => <g key={i}>
          <line x1={pt.x1} y1={pt.y1} x2={pt.x2} y2={pt.y2} stroke="var(--gy-coral)" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx={pt.dx} cy={pt.dy} r="1.2" fill="var(--gy-gold)" />
        </g>)}
        <circle r="2.2" fill="var(--gy-cream)" />
      </g>
    </g>
    <path d="M0 112V106h38v-4h30v6h46v-5h34v7h38v-8h30v5h24v-12h22v-14h18v8h16v-16h20v10h16v-18h18v-6h2v6h14v12h16v-15h18v11h16v-20h18v12h16v-10h18v26Z" fill="var(--gy-city-back)" />
    <path d="M0 112v-4h52v2h66v-3h58v3h42v-7h26v4h22v-18h20v6h16v-10h24v8h14v-14h20v12h16v-16h18v10h16v-12h20v14h10v15Z" fill="var(--gy-city-front)" />
    <g>
      {GY_WINDOWS.map(([x, y, fill, op], i) => <rect key={i} x={x} y={y} width="2.2" height="3" fill={fill} fillOpacity={op} />)}
    </g>
    <rect y="112" width="440" height="16" fill="var(--gy-water)" />
    <rect y="112" width="440" height="1.4" fill="var(--gy-gold)" fillOpacity=".2" />
    <g className="gy-shimmer gy-shimmer-1" fill="var(--gy-gold)" fillOpacity=".42">
      <rect x="364" y="115" width="24" height="1.6" rx=".8" />
      <rect x="370" y="119" width="14" height="1.5" rx=".7" />
      <rect x="366" y="123" width="20" height="1.4" rx=".7" />
    </g>
    <g className="gy-shimmer gy-shimmer-2" fill="var(--gy-turquoise)" fillOpacity=".36">
      <rect x="307" y="116" width="18" height="1.5" rx=".7" />
      <rect x="311" y="121" width="11" height="1.4" rx=".7" />
    </g>
    <g className="gy-shimmer gy-shimmer-3" fill="var(--gy-coral)" fillOpacity=".38">
      <rect x="409" y="116" width="18" height="1.5" rx=".7" />
      <rect x="413" y="121" width="12" height="1.4" rx=".7" />
    </g>
  </>,
};

// Oyunlar sitenin menüsü olmadan açılan ayrı sayfalar (public/ikizkum, public/kumatolyesi, public/mekik, public/geceyarisi). next/link onları site sayfası sanıp ön yüklemeye çalışır; düz bağlantı doğrudan açar.
// Aynı kart sayfada birkaç yerde durur; `place` desen ve geçiş kimliklerini ayırır, yoksa gizli kopyadaki tanım kullanılır.
export function GameCard({ game, language, place }: { game: WorldGame; language: "tr" | "en"; place: string }) {
  const grain = `grain-${place}-${game.id}`;
  return <a href={game.href} className={`world-game world-game-${game.id}`}>
    <svg className="world-game-scene" viewBox="0 -16 440 144" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false">
      <defs><pattern id={grain} width="16" height="16" patternUnits="userSpaceOnUse"><path d="M0 0h2v2H0zM6 2h2v2H6zM12 0h2v2h-2zM2 6h2v2H2zM10 6h2v2h-2zM4 10h2v2H4zM14 10h2v2h-2zM8 14h2v2H8z" fill="#000" fillOpacity=".16" /><path d="M4 0h2v2H4zM10 2h2v2h-2zM0 4h2v2H0zM14 6h2v2h-2zM6 8h2v2H6zM0 12h2v2H0zM10 12h2v2h-2zM4 14h2v2H4z" fill="#fff" fillOpacity=".2" /></pattern></defs>
      {scenes[game.id](grain)}
    </svg>
    <Image className="world-game-logo" src={`/${game.id}/simge.png`} width={96} height={96} alt="" />
    <span className="world-game-text">
      <Image className="world-game-name" src={`/world/${game.id}-ad.png`} width={game.nameWidth} height={136} alt={game.name} sizes="160px" />
      <span className="world-game-line">{game.line[language]}</span>
      <span className="world-game-play"><Play size={16} fill="currentColor" aria-hidden="true" />{(game.action ?? { tr: "Oyna", en: "Play" })[language]}</span>
    </span>
  </a>;
}
