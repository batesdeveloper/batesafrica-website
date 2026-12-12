import { Icon, type IconName } from "./Icon";

const features: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "eye",
    title: "The rate, up front",
    body: "You see the rate, any fee and your Naira amount before you confirm. No surprises at the end.",
  },
  {
    icon: "bolt",
    title: "Quick, careful payouts",
    body: "Once your card is confirmed, the money goes straight to your Bates wallet.",
  },
  {
    icon: "track",
    title: "Know where your trade is",
    body: "Every trade has a reference and a live status from submitted to paid.",
  },
  {
    icon: "chat",
    title: "Help that knows your trade",
    body: "Message support from the trade itself. The team already sees the details.",
  },
];

/** "Why Bates" with a trade receipt as the proof: transparency shown, not claimed. */
export function Features() {
  return (
    <section id="why" className="bg-white py-20 sm:py-28">
      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <h2 className="section-title max-w-xl">What you get with every trade</h2>
          <ul className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2">
            {features.map((f) => (
              <li key={f.title}>
                <span className="flex size-12 items-center justify-center rounded-2xl bg-growth-soft text-growth-text">
                  <Icon name={f.icon} />
                </span>
                <h3 className="mt-4 text-xl font-bold text-forest">{f.title}</h3>
                <p className="mt-1.5 leading-relaxed text-ink-muted">{f.body}</p>
              </li>
            ))}
          </ul>
        </div>

        <figure className="relative mx-auto w-full max-w-[420px]">
          <div className="relative rotate-[1.5deg] rounded-[28px] bg-white p-7 shadow-[var(--shadow-lift)] ring-1 ring-line">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-ink-muted">Trade receipt</p>
                <p className="text-lg font-extrabold text-forest">BT-24-0193</p>
              </div>
              <span className="rounded-full bg-growth-soft px-3 py-1 text-sm font-bold text-growth-text">
                Paid
              </span>
            </div>
            <dl className="mt-6 space-y-3 text-[15px]">
              {[
                ["Card", "Amazon · United States"],
                ["Card value", "$200.00"],
                ["Rate", "Locked when you confirmed"],
                ["Fee", "Shown before you confirmed"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className="text-ink-muted">{k}</dt>
                  <dd className="text-right font-semibold text-ink">{v}</dd>
                </div>
              ))}
              <div className="flex justify-between gap-4 border-t border-dashed border-line pt-4">
                <dt className="font-bold text-forest">You received</dt>
                <dd className="font-extrabold text-forest">To your wallet</dd>
              </div>
            </dl>
            <div className="mt-6 flex items-center gap-3 rounded-2xl bg-mist p-4 text-sm text-ink-muted">
              <Icon name="receipt" className="size-5 shrink-0 text-growth-text" />
              Every trade keeps a receipt like this in your history.
            </div>
          </div>
          <figcaption className="sr-only">
            Example trade receipt showing card, value, rate, fee and payout.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
