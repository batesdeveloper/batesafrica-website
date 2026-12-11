import Image from "next/image";
import { Icon, type IconName } from "./Icon";
import { UsdtFlow } from "./UsdtFlow";

const flow: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "network",
    title: "Pick the network",
    body: "Every USDT address is labelled with its exact blockchain network.",
  },
  {
    icon: "rate",
    title: "Lock your rate",
    body: "See the Naira rate and any network fee before you confirm.",
  },
  {
    icon: "clock",
    title: "Wait for confirmations",
    body: "Transfers are credited after the required network confirmations.",
  },
  {
    icon: "wallet",
    title: "Settle in your wallet",
    body: "Your Naira or USDT lands in your Bates wallet with a full record.",
  },
];

export function Usdt({ logo = null }: { logo?: string | null }) {
  return (
    <section id="usdt" className="relative overflow-hidden bg-forest py-20 text-white sm:py-28">
      <div
        aria-hidden="true"
        className="bg-grid-dark absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <div className="container-page relative grid items-center gap-14 lg:grid-cols-2">
        <div className="reveal">
          <p className="eyebrow !text-growth-on-dark">
            {logo && (
              <Image
                src={logo}
                alt=""
                width={28}
                height={28}
                className="size-7 rounded-full bg-white object-contain p-0.5"
              />
            )}
            USDT trading
          </p>
          <h2 className="mt-3 text-3xl leading-[1.1] font-extrabold tracking-[-0.02em] text-balance sm:text-4xl lg:text-5xl">
            Convert between USDT and Naira, clearly
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-on-dark-muted">
            USDT is its own product on Bates, with its own rates, limits and checks. Bates is
            preparing USDT services; supported networks and rates will be shown in the app before
            you trade.
          </p>
          <div className="mt-8 rounded-2xl border border-gold/40 bg-gold/10 p-5">
            <p className="flex gap-3 text-[15px] leading-relaxed text-white">
              <Icon name="shield" className="mt-0.5 size-5 shrink-0 text-gold" />
              <span>
                <strong className="font-semibold">Network matters.</strong> USDT on one blockchain
                is not the same as USDT on another. Always send on the exact network shown for your
                address.
              </span>
            </p>
          </div>
        </div>

        <ol className="grid gap-3 sm:grid-cols-2">
          {flow.map((f, i) => (
            <li
              key={f.title}
              className="reveal rounded-[var(--radius-card)] border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-white/25 hover:bg-white/[0.07]"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-xl bg-growth text-forest-deep">
                  <Icon name={f.icon} />
                </span>
                <span className="text-sm font-semibold text-on-dark-muted">Step {i + 1}</span>
              </div>
              <h3 className="mt-5 text-lg font-bold">{f.title}</h3>
              <p className="mt-1.5 leading-relaxed text-on-dark-muted">{f.body}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="container-page relative">
        <UsdtFlow />
      </div>
    </section>
  );
}
