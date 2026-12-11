import { Icon, type IconName } from "./Icon";

const benefits: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "card",
    title: "Simple to use",
    body: "A few clear steps for every trade, written in plain language, built for first-timers.",
  },
  {
    icon: "eye",
    title: "Transparent rates",
    body: "The rate, any fee and your final amount are on screen before you confirm.",
  },
  {
    icon: "track",
    title: "Track every trade",
    body: "Each trade has a reference and a live status, from submitted to completed.",
  },
  {
    icon: "wallet",
    title: "One wallet",
    body: "Keep your balance in one place and withdraw to your own Nigerian bank account.",
  },
  {
    icon: "chat",
    title: "Real support",
    body: "Ask about any trade from inside the app and talk to people who can see it.",
  },
];

export function WhyBates() {
  return (
    <section id="why" className="bg-white py-20 sm:py-28">
      <div className="container-page">
        <div className="reveal max-w-2xl">
          <p className="eyebrow">Why Bates</p>
          <h2 className="section-title mt-3">Built around clarity</h2>
          <p className="lead mt-4">
            No hidden steps and no surprises at the end. Just a straightforward way to trade.
          </p>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {benefits.map((b, i) => (
            <li
              key={b.title}
              className={`reveal group rounded-[var(--radius-card)] border border-line bg-white p-7 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-growth/40 hover:shadow-[var(--shadow-card)] ${
                i < 2 ? "lg:col-span-3" : "lg:col-span-2"
              }`}
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-growth-soft text-growth-text transition-colors group-hover:bg-forest group-hover:text-white">
                <Icon name={b.icon} />
              </span>
              <h3 className="mt-5 text-xl font-bold text-forest">{b.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-muted">{b.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
