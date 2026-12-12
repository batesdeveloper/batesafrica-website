import type { CSSProperties } from "react";
import { HeroStage } from "./HeroStage";
import { Icon } from "./Icon";
import { StoreButtons } from "./StoreButtons";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const promises = [
  "See the rate before you confirm",
  "Every trade tracked",
  "Real people in support",
];

export function Hero({
  images,
  usdtLogo = null,
}: {
  images: Record<string, string>;
  usdtLogo?: string | null;
}) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24"
    >
      <div className="container-page relative grid items-center gap-14 lg:grid-cols-[1.08fr_1fr] lg:gap-6">
        <div>
          <p
            style={delay(0)}
            className="enter inline-flex items-center gap-2 rounded-lg bg-growth-soft px-3 py-1.5 text-sm font-semibold text-growth-text"
          >
            <span className="size-2 rounded-full bg-growth" aria-hidden="true" />
            Gift cards and USDT, paid in Naira
          </p>
          <h1
            style={delay(60)}
            className="enter mt-6 text-[3rem] leading-[0.95] font-extrabold tracking-[-0.045em] text-forest sm:text-[4.25rem] lg:text-[5rem]"
          >
            <span className="block">Buy and sell</span>
            <span className="block">gift cards.</span>
            <span className="block">Trade USDT.</span>
          </h1>
          <p
            style={delay(160)}
            className="enter mt-6 max-w-[30rem] text-lg leading-relaxed text-ink-muted sm:text-xl"
          >
            Simple, secure and convenient. Pick your card, see exactly what you&apos;ll get, and
            follow your trade until the money lands.
          </p>
          <div style={delay(240)} className="enter mt-8">
            <StoreButtons />
          </div>
          <ul style={delay(320)} className="enter mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {promises.map((p) => (
              <li key={p} className="flex items-center gap-2 text-[15px] font-medium text-ink">
                <span className="flex size-5 items-center justify-center rounded-full bg-growth text-forest-deep">
                  <Icon name="check" className="size-3.5" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <HeroStage images={images} usdtLogo={usdtLogo} />
      </div>
    </section>
  );
}
