import { Mark } from "./Logo";

export function CtaBand() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container-page">
        <div className="reveal relative overflow-hidden rounded-[32px] bg-forest px-7 py-14 text-white sm:px-14">
          <div
            aria-hidden="true"
            className="drift absolute -right-24 -bottom-40 size-[420px] rounded-full bg-growth/30 blur-[100px]"
          />
          <div className="relative grid items-center gap-8 md:grid-cols-[auto_1fr_auto]">
            <Mark size={72} tile="var(--color-growth)" />
            <div>
              <h2 className="text-3xl leading-tight font-extrabold tracking-[-0.02em] sm:text-4xl">
                Ready when you are
              </h2>
              <p className="mt-2 max-w-xl text-lg text-on-dark-muted">
                Gift cards and USDT, with clear rates and every step tracked.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href="#app" className="btn-primary">
                Start trading
              </a>
              <a href="#gift-cards" className="btn-ghost-dark">
                Explore gift cards
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
