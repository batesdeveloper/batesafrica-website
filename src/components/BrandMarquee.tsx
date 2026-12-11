import { giftCards } from "@/content/cards";

const items = [...giftCards.map((c) => c.brand), "USDT"];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center gap-3 pr-3" aria-hidden={hidden || undefined}>
      {items.map((name) => (
        <li
          key={name}
          className="flex h-11 items-center gap-2.5 rounded-full border border-line bg-white px-5 text-[15px] font-semibold whitespace-nowrap text-forest"
        >
          <span
            className={`size-2 rounded-full ${name === "USDT" ? "bg-gold" : "bg-growth"}`}
            aria-hidden="true"
          />
          {name}
        </li>
      ))}
    </ul>
  );
}

/** Infinite strip of card brands. Pure CSS; pauses on hover; static under reduced motion. */
export function BrandMarquee() {
  return (
    <section
      aria-label="Cards and assets you can trade"
      className="border-b border-line bg-mist py-6"
    >
      <div className="marquee relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="marquee-track flex w-max">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
