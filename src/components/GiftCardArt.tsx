import { Mark } from "./Logo";

/**
 * Bates-designed card art. Deliberately not a copy of any brand's card design:
 * brand names appear as plain text only.
 */
const palettes = [
  { bg: "linear-gradient(140deg,#0b4a31 0%,#033823 60%,#022618 100%)", fg: "#fff", sub: "#C9D8CF" },
  { bg: "linear-gradient(140deg,#f7f9f8 0%,#e3f5ea 100%)", fg: "#033823", sub: "#4A5A52" },
  { bg: "linear-gradient(140deg,#13293d 0%,#0b1a28 100%)", fg: "#fff", sub: "#c4d0dc" },
  { bg: "linear-gradient(140deg,#fff7e0 0%,#fde9b0 100%)", fg: "#3a2a00", sub: "#5c4a1a" },
  { bg: "linear-gradient(140deg,#2a1e3d 0%,#18112a 100%)", fg: "#fff", sub: "#d4cbe4" },
  { bg: "linear-gradient(140deg,#ffffff 0%,#eef1f6 100%)", fg: "#0e1a14", sub: "#4A5A52" },
];

export function paletteFor(key: string) {
  let h = 0;
  for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return palettes[h % palettes.length]!;
}

export function GiftCardArt({
  brand,
  region,
  value,
  className = "",
  palette,
}: {
  brand: string;
  region: string;
  value?: string;
  className?: string;
  palette?: number;
}) {
  const p = palette !== undefined ? palettes[palette % palettes.length]! : paletteFor(brand);
  return (
    <div
      className={`relative aspect-[1.586] overflow-hidden rounded-[18px] p-5 shadow-[var(--shadow-lift)] ring-1 ring-black/5 ${className}`}
      style={{ background: p.bg, color: p.fg }}
    >
      <div
        aria-hidden="true"
        className="absolute -right-10 -bottom-16 size-48 rounded-full opacity-[0.12]"
        style={{ border: `28px solid ${p.fg}` }}
      />
      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-start justify-between gap-3">
          <span
            className="text-xs font-semibold tracking-[0.14em] uppercase"
            style={{ color: p.sub }}
          >
            Gift card
          </span>
          <Mark size={22} />
        </div>
        <div>
          <p className="text-[1.35rem] leading-tight font-extrabold tracking-[-0.02em]">{brand}</p>
          <div
            className="mt-1 flex items-center justify-between text-sm font-medium"
            style={{ color: p.sub }}
          >
            <span>{region}</span>
            {value && (
              <span className="text-base font-bold" style={{ color: p.fg }}>
                {value}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
