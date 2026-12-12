import { giftCards } from "@/content/cards";
import { BrandBubble } from "./BrandBubble";

function Row({ images, hidden = false }: { images: Record<string, string>; hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={hidden || undefined}>
      {giftCards.map((c) => (
        <li key={c.brand} className="flex items-center gap-3 whitespace-nowrap">
          <BrandBubble
            brand={c.brand}
            image={images[`${c.brand}|us`]}
            size={40}
            className="!shadow-none"
          />
          <span className="text-[17px] font-semibold text-forest">{c.brand}</span>
        </li>
      ))}
    </ul>
  );
}

/** Infinite strip of the cards Bates trades. Pure CSS; pauses on hover; static under reduced motion. */
export function BrandMarquee({ images }: { images: Record<string, string> }) {
  return (
    <section aria-label="Gift cards you can trade" className="border-y border-line bg-white py-7">
      <div className="marquee relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="marquee-track flex w-max">
          <Row images={images} />
          <Row images={images} hidden />
        </div>
      </div>
    </section>
  );
}
