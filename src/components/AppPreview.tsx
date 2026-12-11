import type { CSSProperties, ReactNode } from "react";
import { CountUp } from "./CountUp";
import { TrackerDemo } from "./TrackerDemo";
import { Mark } from "./Logo";
import { Icon, type IconName } from "./Icon";

function Phone({
  label,
  children,
  delay = 0,
}: {
  label: string;
  children: ReactNode;
  delay?: number;
}) {
  return (
    <figure className="reveal w-[236px] shrink-0 snap-center">
      <div
        className="float-soft rounded-[42px] bg-ink p-2.5 shadow-[var(--shadow-lift)]"
        style={{ "--d": `${delay}ms` } as CSSProperties}
      >
        <div className="relative h-[520px] overflow-hidden rounded-[34px] bg-white">
          <div
            aria-hidden="true"
            className="absolute top-2.5 left-1/2 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-ink"
          />
          <div className="h-full overflow-hidden pt-11 text-[13px]">{children}</div>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-[15px] font-semibold text-forest">
        {label}
      </figcaption>
    </figure>
  );
}

function Row({
  icon,
  title,
  sub,
  right,
  tone = "neutral",
}: {
  icon: IconName;
  title: string;
  sub: string;
  right: string;
  tone?: "neutral" | "good" | "wait";
}) {
  const toneCls =
    tone === "good" ? "text-growth-text" : tone === "wait" ? "text-[#8a5a00]" : "text-forest";
  return (
    <div className="flex items-center gap-2.5 py-2.5">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-mist text-forest">
        <Icon name={icon} className="size-[18px]" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-semibold text-ink">{title}</span>
        <span className="block truncate text-[11.5px] text-ink-muted">{sub}</span>
      </span>
      <span className={`shrink-0 font-bold ${toneCls}`}>{right}</span>
    </div>
  );
}

const Sample = () => (
  <span className="rounded-full bg-gold/25 px-2 py-0.5 text-[10px] font-bold tracking-wide text-[#5c4a1a] uppercase">
    Sample
  </span>
);

export function AppPreview() {
  return (
    <section id="app" className="overflow-hidden bg-mist py-20 sm:py-28">
      <div className="container-page">
        <div className="reveal grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">The Bates app</p>
            <h2 className="section-title mt-3">Your trades, wallet and history in one app</h2>
            <p className="lead mt-4">
              The Bates app for Android and iPhone is in development. Here is a preview of how it
              will work. Screens show sample data.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <span className="btn-dark cursor-default opacity-90" aria-disabled="true">
              Android · Coming soon
            </span>
            <span className="btn-ghost cursor-default bg-white" aria-disabled="true">
              iPhone · Coming soon
            </span>
          </div>
        </div>
      </div>

      <div
        className="mt-14 snap-x snap-mandatory overflow-x-auto px-5 pb-6 sm:px-8"
        tabIndex={0}
        aria-label="App screen previews, scroll sideways"
      >
        <div className="mx-auto flex w-max gap-6" role="list">
          {/* Dashboard */}
          <div role="listitem">
            <Phone label="Dashboard" delay={0}>
              <div className="px-4">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 font-bold text-forest">
                    <Mark size={22} /> Hi, Ada
                  </span>
                  <Sample />
                </div>
                <div className="mt-4 rounded-2xl bg-forest p-4 text-white">
                  <p className="text-[11.5px] text-on-dark-muted">Wallet balance</p>
                  <p className="mt-1 text-2xl font-extrabold tracking-tight">
                    <CountUp to={248500} prefix="₦" />
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2 text-center text-[12px] font-semibold">
                    <span className="rounded-xl bg-growth py-2 text-forest-deep">Sell card</span>
                    <span className="rounded-xl bg-white/10 py-2">Withdraw</span>
                  </div>
                </div>
                <p className="mt-5 font-bold text-forest">Recent</p>
                <Row
                  icon="card"
                  title="Gift card · US $100"
                  sub="Sell · In review"
                  right="Pending"
                  tone="wait"
                />
                <Row icon="coin" title="USDT → NGN" sub="Completed" right="+₦74,100" tone="good" />
                <Row icon="wallet" title="Withdrawal" sub="To your bank" right="−₦50,000" />
              </div>
            </Phone>
          </div>

          {/* Marketplace */}
          <div role="listitem">
            <Phone label="Gift card marketplace" delay={-1400}>
              <div className="px-4">
                <div className="flex items-center justify-between">
                  <p className="text-base font-bold text-forest">Gift cards</p>
                  <Sample />
                </div>
                <div className="mt-3 flex h-9 items-center gap-2 rounded-full bg-mist px-3 text-ink-muted">
                  <Icon name="search" className="size-4" /> Search cards
                </div>
                <div className="mt-3 flex gap-1.5 text-[11.5px] font-semibold">
                  <span className="rounded-full bg-forest px-2.5 py-1 text-white">US</span>
                  <span className="rounded-full bg-mist px-2.5 py-1 text-forest">UK</span>
                  <span className="rounded-full bg-mist px-2.5 py-1 text-forest">Canada</span>
                  <span className="rounded-full bg-mist px-2.5 py-1 text-forest">EU</span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  {["Shopping", "Gaming", "App store", "Prepaid", "Media", "Games"].map((n, i) => (
                    <div
                      key={n}
                      className={`flex aspect-[1.4] flex-col justify-end rounded-xl p-2.5 font-bold ${
                        [
                          "bg-forest text-white",
                          "bg-growth-soft text-forest",
                          "bg-[#13293d] text-white",
                          "bg-[#fde9b0] text-[#3a2a00]",
                        ][i % 4]
                      }`}
                    >
                      {n}
                    </div>
                  ))}
                </div>
              </div>
            </Phone>
          </div>

          {/* Sell flow */}
          <div role="listitem">
            <Phone label="Sell a gift card" delay={-2800}>
              <div className="px-4">
                <div className="flex items-center justify-between">
                  <p className="text-base font-bold text-forest">Review trade</p>
                  <Sample />
                </div>
                <div className="mt-4 rounded-2xl border border-line p-3.5">
                  <p className="text-[11.5px] text-ink-muted">Card</p>
                  <p className="font-bold text-ink">Shopping card · United States</p>
                  <p className="mt-3 text-[11.5px] text-ink-muted">Card value</p>
                  <p className="font-bold text-ink">$100.00</p>
                </div>
                <dl className="mt-3 space-y-2 rounded-2xl bg-mist p-3.5">
                  <div className="flex justify-between">
                    <dt className="text-ink-muted">Rate</dt>
                    <dd className="font-semibold">₦ — /$ (live)</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-ink-muted">Fee</dt>
                    <dd className="font-semibold">Shown here</dd>
                  </div>
                  <div className="flex justify-between border-t border-line pt-2">
                    <dt className="font-bold text-forest">You receive</dt>
                    <dd className="font-extrabold text-forest">₦ —</dd>
                  </div>
                </dl>
                <p className="mt-3 flex items-center gap-1.5 text-[11.5px] text-ink-muted">
                  <Icon name="clock" className="size-4" /> Rate held for a short time
                </p>
                <span className="mt-4 flex h-11 items-center justify-center rounded-full bg-growth font-bold text-forest-deep">
                  Confirm and submit
                </span>
              </div>
            </Phone>
          </div>

          {/* Wallet */}
          <div role="listitem">
            <Phone label="Wallet" delay={-4200}>
              <div className="px-4">
                <div className="flex items-center justify-between">
                  <p className="text-base font-bold text-forest">Wallet</p>
                  <Sample />
                </div>
                <div className="mt-4 rounded-2xl bg-mist p-4">
                  <p className="text-[11.5px] text-ink-muted">Naira</p>
                  <p className="text-2xl font-extrabold tracking-tight text-forest">
                    <CountUp to={248500} prefix="₦" />
                  </p>
                  <p className="mt-2 text-[11.5px] text-ink-muted">
                    On hold for open trades: ₦0.00
                  </p>
                </div>
                <div className="mt-3 rounded-2xl bg-mist p-4">
                  <p className="text-[11.5px] text-ink-muted">USDT</p>
                  <p className="text-xl font-extrabold tracking-tight text-forest">120.500000</p>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2 text-center font-semibold">
                  <span className="rounded-xl bg-forest py-2.5 text-white">Deposit</span>
                  <span className="rounded-xl border border-line py-2.5 text-forest">Withdraw</span>
                </div>
                <p className="mt-4 flex items-center gap-1.5 text-[11.5px] text-ink-muted">
                  <Icon name="lock" className="size-4" /> Withdrawals need your PIN
                </p>
              </div>
            </Phone>
          </div>

          {/* History */}
          <div role="listitem">
            <Phone label="Transaction history" delay={-5600}>
              <div className="px-4">
                <div className="flex items-center justify-between">
                  <p className="text-base font-bold text-forest">History</p>
                  <Sample />
                </div>
                <div className="mt-3 rounded-2xl border border-line p-3.5">
                  <p className="text-[11.5px] text-ink-muted">Ref BT-24-0193</p>
                  <p className="font-bold text-ink">Gift card · US $100</p>
                  <TrackerDemo />
                </div>
                <Row
                  icon="coin"
                  title="USDT → NGN"
                  sub="12 Dec · Completed"
                  right="+₦74,100"
                  tone="good"
                />
                <Row icon="wallet" title="Withdrawal" sub="10 Dec · Completed" right="−₦50,000" />
              </div>
            </Phone>
          </div>
        </div>
      </div>
    </section>
  );
}
