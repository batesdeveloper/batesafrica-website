import type { CSSProperties } from "react";
import { HeroVisual } from "./HeroVisual";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
import { Icon } from "./Icon";

export function Hero({
  cardImages,
  usdtLogo,
}: {
  cardImages: [string | null, string | null];
  usdtLogo: string | null;
}) {
  return (
    <section id="top" className="relative overflow-hidden bg-forest text-white">
      <div
        aria-hidden="true"
        className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="drift absolute -top-40 right-[-10%] size-[640px] rounded-full bg-growth/25 blur-[120px]"
      />
      <div aria-hidden="true" className="absolute top-28 left-[8%] size-2.5 rounded-full bg-gold" />

      <div className="container-page relative grid items-center gap-12 pt-32 pb-20 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pt-40 lg:pb-28">
        <div>
          <p
            style={delay(0)}
            className="enter inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm font-medium text-on-dark-muted"
          >
            <span className="live-dot relative size-1.5 rounded-full bg-gold" aria-hidden="true" />
            Gift cards and USDT, in Naira
          </p>
          <h1
            style={delay(60)}
            className="enter mt-6 text-[2.6rem] leading-[1.02] font-extrabold tracking-[-0.035em] text-balance sm:text-6xl lg:text-[4.25rem]"
          >
            Buy and sell gift cards. <span className="text-growth-on-dark">Trade USDT.</span>
          </h1>
          <p
            style={delay(160)}
            className="enter mt-6 max-w-[34rem] text-lg leading-relaxed text-on-dark-muted sm:text-xl"
          >
            Simple, secure and convenient. See the rate before you confirm, follow every trade step
            by step, and get support from real people.
          </p>
          <div
            style={delay(240)}
            className="enter mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
          >
            <a href="#app" className="btn-primary">
              Start trading
              <Icon name="arrow" className="size-5" />
            </a>
            <a href="#gift-cards" className="btn-ghost-dark">
              Explore gift cards
            </a>
          </div>
          <a
            href="#app"
            style={delay(320)}
            className="enter mt-5 inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-on-dark-muted underline-offset-4 hover:text-white hover:underline"
          >
            Download the app
            <Icon name="arrow" className="size-4" />
          </a>
        </div>
        <HeroVisual cardImages={cardImages} usdtLogo={usdtLogo} />
      </div>
    </section>
  );
}
