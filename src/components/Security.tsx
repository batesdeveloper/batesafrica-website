import { Icon, type IconName } from "./Icon";

const points: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "lock",
    title: "PIN and device checks",
    body: "Withdrawals and new devices ask you to confirm it's really you.",
  },
  {
    icon: "check",
    title: "Paid after confirmation",
    body: "Card payouts happen once the card is checked, so balances are real.",
  },
  {
    icon: "people",
    title: "People review the unusual",
    body: "Anything odd is paused for a person to check, never pushed through.",
  },
  {
    icon: "data",
    title: "Your data, handled carefully",
    body: "We collect only what we need, in line with Nigeria's data protection law.",
  },
];

export function Security() {
  return (
    <section id="security" className="bg-white py-20 sm:py-28">
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.6fr] lg:items-end">
          <h2 className="section-title">How we protect your account</h2>
          <p className="lead lg:pb-1">
            We check it&apos;s you before money moves, and a person reviews anything unusual. We
            will never ask for your PIN, password or one-time code.
          </p>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((p) => (
            <li key={p.title} className="rounded-[26px] border border-line p-7">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-forest text-white">
                <Icon name={p.icon} />
              </span>
              <h3 className="mt-5 text-lg font-bold text-forest">{p.title}</h3>
              <p className="mt-1.5 leading-relaxed text-ink-muted">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
