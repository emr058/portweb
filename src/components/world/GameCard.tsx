import type { ReactNode } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import type { WorldGame } from "@/data/world";

// Kartın zemini logodaki dünyanın devamı: İkiz Kum'da kavanozdan dökülen kum, Kum Atölyesi'nde denizin dibi.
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
};

// Oyunlar sitenin menüsü olmadan açılan ayrı sayfalar (public/ikizkum, public/kumatolyesi). next/link onları site sayfası sanıp ön yüklemeye çalışır; düz bağlantı doğrudan açar.
// Aynı kart sayfada birkaç yerde durur; `place` kum deseninin kimliğini ayırır, yoksa gizli kopyadaki desen kullanılır ve kum düz renk kalır.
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
      <span className="world-game-play"><Play size={16} fill="currentColor" aria-hidden="true" />{language === "tr" ? "Oyna" : "Play"}</span>
    </span>
  </a>;
}
