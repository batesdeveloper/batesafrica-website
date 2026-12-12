import Image from "next/image";

/**
 * Round brand token. Shows the official image if the owner added one (public/cards),
 * otherwise a neutral monogram. Never a drawn copy of a brand logo.
 */
const tones = [
  "bg-forest text-white",
  "bg-growth-soft text-forest",
  "bg-[#FFF3D1] text-[#5c4a1a]",
  "bg-[#E8EEF7] text-[#13293d]",
  "bg-white text-forest ring-1 ring-line",
  "bg-[#0E1A14] text-white",
];

export function toneFor(key: string) {
  let h = 0;
  for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return tones[h % tones.length]!;
}

export function monogram(brand: string) {
  const words = brand
    .replace(/[^A-Za-z0-9 ]/g, "")
    .split(" ")
    .filter(Boolean);
  return (words.length > 1 ? words[0]![0]! + words[1]![0]! : brand.slice(0, 2)).toUpperCase();
}

export function BrandBubble({
  brand,
  image,
  size = 48,
  className = "",
}: {
  brand: string;
  image?: string | null;
  size?: number;
  className?: string;
}) {
  if (image) {
    return (
      <span
        className={`relative inline-block shrink-0 overflow-hidden rounded-full bg-white shadow-[var(--shadow-card)] ring-1 ring-black/5 ${className}`}
        style={{ width: size, height: size }}
      >
        <Image src={image} alt={brand} fill sizes={`${size}px`} className="object-cover" />
      </span>
    );
  }
  return (
    <span
      role="img"
      aria-label={brand}
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-extrabold tracking-tight shadow-[var(--shadow-card)] ${toneFor(brand)} ${className}`}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.34) }}
    >
      {monogram(brand)}
    </span>
  );
}
