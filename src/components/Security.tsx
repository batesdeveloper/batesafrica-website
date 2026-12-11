import { Icon, type IconName } from "./Icon";

const points: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "lock",
    title: "Account protection",
    body: "Your account is protected with a PIN and device checks, and sensitive actions like withdrawals ask you to confirm it's really you.",
  },
  {
    icon: "user",
    title: "Verified customers",
    body: "We verify identity before higher limits are unlocked. It protects you and keeps fraud off the platform.",
  },
  {
    icon: "check",
    title: "Paid only after confirmation",
    body: "Gift-card payouts happen after the card has been checked and confirmed, so balances reflect real, completed trades.",
  },
  {
    icon: "people",
    title: "People review the unusual",
    body: "Trades that look unusual are paused for review by our team instead of being pushed through automatically.",
  },
  {
    icon: "data",
    title: "Careful with your data",
    body: "We collect only what we need, and handle personal data in line with Nigeria's data protection law.",
  },
  {
    icon: "track",
    title: "A record of everything",
    body: "Every trade and wallet movement is recorded with a reference, so nothing is lost and you can always check your history.",
  },
];

export function Security() {
  return (
    <section id="security" className="bg-white py-20 sm:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
        <div className="reveal lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">Trust and security</p>
          <h2 className="section-title mt-3">How we look after your account and your money</h2>
          <p className="lead mt-4">
            Security is part of how Bates is built, not an add-on. Here is what that means for you.
          </p>
          <div className="mt-8 flex items-center gap-3 rounded-2xl bg-mist p-5 text-[15px] text-ink-muted">
            <Icon name="shield" className="size-6 shrink-0 text-growth-text" />
            We will never ask for your PIN, password or one-time code by phone, email or chat.
          </div>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {points.map((p) => (
            <li key={p.title} className="reveal rounded-[var(--radius-card)] bg-mist p-7">
              <span className="flex size-12 items-center justify-center rounded-xl bg-forest text-white">
                <Icon name={p.icon} />
              </span>
              <h3 className="mt-5 text-lg font-bold text-forest">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-muted">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
