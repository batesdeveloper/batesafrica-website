import Image from "next/image";
import { BrandBubble } from "./BrandBubble";
import { Icon } from "./Icon";

const cluster = [
  { b: "Amazon", s: 84, x: "8%", y: "18%" },
  { b: "Apple", s: 64, x: "34%", y: "4%" },
  { b: "Steam", s: 72, x: "58%", y: "22%" },
  { b: "Google Play", s: 58, x: "26%", y: "50%" },
  { b: "Xbox", s: 66, x: "50%", y: "58%" },
  { b: "Sephora", s: 52, x: "76%", y: "6%" },
  { b: "Nike", s: 56, x: "78%", y: "52%" },
  { b: "eBay", s: 48, x: "4%", y: "64%" },
];

export function Products({
  images,
  usdtLogo = null,
}: {
  images: Record<string, string>;
  usdtLogo?: string | null;
}) {
  return (
    <section id="products" className="bg-white py-20 sm:py-28">
      <div className="container-page">
        <div className="max-w-2xl">
          <h2 className="section-title">Sell cards, buy cards, trade USDT</h2>
          <p className="lead mt-4">
            Sell cards you don&apos;t need, buy the ones you do, and move between USDT and Naira,
            all from one wallet.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {/* Sell */}
          <article className="relative overflow-hidden rounded-[32px] bg-growth-soft p-8 sm:p-10 lg:col-span-7">
            <h3 className="text-[1.9rem] leading-tight font-extrabold tracking-[-0.03em] text-forest">
              Sell gift cards
            </h3>
            <p className="mt-2 max-w-sm text-[17px] leading-relaxed text-ink-muted">
              Turn cards you won&apos;t use into Naira. Choose the country, upload the card, see
              your payout.
            </p>
            <a
              href="#how-it-works"
              className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-growth-text hover:underline"
            >
              How selling works <Icon name="arrow" className="size-4" />
            </a>
            <div className="relative mt-6 h-[260px]" aria-hidden="true">
              {cluster.map((c) => (
                <span key={c.b} className="absolute" style={{ left: c.x, top: c.y }}>
                  <BrandBubble brand={c.b} image={images[`${c.b}|us`]} size={c.s} />
                </span>
              ))}
            </div>
          </article>

          {/* Buy */}
          <article className="relative overflow-hidden rounded-[32px] bg-[#FFF8E3] p-8 sm:p-10 lg:col-span-5">
            <h3 className="text-[1.9rem] leading-tight font-extrabold tracking-[-0.03em] text-forest">
              Buy gift cards
            </h3>
            <p className="mt-2 text-[17px] leading-relaxed text-ink-muted">
              Pay from your wallet and get the code in the app, ready to use or send as a gift.
            </p>
            <ul className="mt-7 space-y-3" aria-hidden="true">
              {[
                ["Netflix", "United States · $25"],
                ["Spotify", "United Kingdom · £10"],
                ["PlayStation", "Europe · €50"],
              ].map(([b, d], i) => (
                <li
                  key={b}
                  className={`flex items-center gap-3 rounded-2xl bg-white p-3 shadow-[var(--shadow-card)] ${i === 1 ? "translate-x-4" : ""}`}
                >
                  <BrandBubble
                    brand={b!}
                    image={images[`${b}|us`]}
                    size={40}
                    className="!shadow-none"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold text-ink">{b}</span>
                    <span className="block text-sm text-ink-muted">{d}</span>
                  </span>
                  <span className="rounded-lg bg-forest px-3 py-1 text-xs font-bold text-white">
                    Buy
                  </span>
                </li>
              ))}
            </ul>
          </article>

          {/* USDT */}
          <article className="relative overflow-hidden rounded-[32px] bg-forest p-8 text-white sm:p-10 lg:col-span-5">
            <h3 className="relative text-[1.9rem] leading-tight font-extrabold tracking-[-0.03em]">
              USDT and Naira
            </h3>
            <p className="relative mt-2 text-[17px] leading-relaxed text-on-dark-muted">
              Buy or sell USDT at a rate you see up front. Every address shows its network, so you
              always send on the right one.
            </p>
            <div className="relative mt-8 flex items-center gap-3" aria-hidden="true">
              <span className="relative flex size-16 items-center justify-center overflow-hidden rounded-full bg-white text-2xl font-extrabold text-forest ring-4 ring-gold">
                {usdtLogo ? (
                  <Image src={usdtLogo} alt="" fill sizes="64px" className="object-contain p-2" />
                ) : (
                  "₮"
                )}
              </span>
              <span className="h-0.5 flex-1 border-t-2 border-dashed border-white/40" />
              <span className="flex size-16 items-center justify-center rounded-full bg-growth text-2xl font-extrabold text-forest-deep">
                ₦
              </span>
            </div>
            <p className="relative mt-5 text-sm text-on-dark-muted">
              USDT services open in the app when Bates launches them.
            </p>
          </article>

          {/* Wallet */}
          <article className="relative overflow-hidden rounded-[32px] bg-mist p-8 sm:p-10 lg:col-span-7">
            <div className="grid items-center gap-8 sm:grid-cols-2">
              <div>
                <h3 className="text-[1.9rem] leading-tight font-extrabold tracking-[-0.03em] text-forest">
                  One Naira wallet
                </h3>
                <p className="mt-2 text-[17px] leading-relaxed text-ink-muted">
                  Every payout lands here. Withdraw to your own bank account whenever you&apos;re
                  ready.
                </p>
              </div>
              <div
                className="rounded-[24px] bg-white p-5 shadow-[var(--shadow-lift)]"
                aria-hidden="true"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm text-ink-muted">Available</span>
                  <span className="rounded-full bg-gold/25 px-2 py-0.5 text-[10px] font-bold text-[#5c4a1a]">
                    Sample
                  </span>
                </div>
                <p className="mt-1 text-[2rem] font-extrabold tracking-tight text-forest">
                  ₦482,750.00
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2 text-center text-sm font-semibold">
                  <span className="rounded-xl bg-forest py-2.5 text-white">Withdraw</span>
                  <span className="rounded-xl border border-line py-2.5 text-forest">History</span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
