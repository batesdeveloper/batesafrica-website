import { BrandBubble } from "./BrandBubble";
import { Mark } from "./Logo";
import { Icon, type IconName } from "./Icon";

/** App screens drawn for the website. All figures are sample data. */

type Imgs = Record<string, string>;

const actions: { icon: IconName; label: string }[] = [
  { icon: "gift", label: "Sell card" },
  { icon: "card", label: "Buy card" },
  { icon: "coin", label: "USDT" },
  { icon: "wallet", label: "Withdraw" },
];

function TabBar() {
  const tabs: { icon: IconName; label: string }[] = [
    { icon: "wallet", label: "Home" },
    { icon: "gift", label: "Cards" },
    { icon: "coin", label: "USDT" },
    { icon: "receipt", label: "History" },
  ];
  return (
    <div className="absolute inset-x-0 bottom-0 border-t border-line bg-white/95 px-5 pt-2.5 pb-6">
      <div className="flex justify-between">
        {tabs.map((t, i) => (
          <span
            key={t.label}
            className={`flex flex-col items-center gap-0.5 text-[9.5px] font-semibold ${i === 0 ? "text-forest" : "text-ink-muted"}`}
          >
            <Icon name={t.icon} className="size-[18px]" />
            {t.label}
          </span>
        ))}
      </div>
      <span className="absolute bottom-1.5 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-ink/80" />
    </div>
  );
}

export function HomeScreen({ images = {} }: { images?: Imgs }) {
  const rows = [
    { brand: "Amazon", region: "United States · USD" },
    { brand: "Apple", region: "United Kingdom · GBP" },
    { brand: "Steam", region: "Europe · EUR" },
    { brand: "Google Play", region: "Canada · CAD" },
  ];
  return (
    <div className="px-4 pt-3 text-[12px]">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2">
          <Mark size={26} />
          <span>
            <span className="block text-[10.5px] text-ink-muted">Good morning</span>
            <span className="block text-[13px] font-bold text-ink">Ada</span>
          </span>
        </span>
        <span className="rounded-full bg-gold/25 px-2 py-0.5 text-[9.5px] font-bold text-[#5c4a1a]">
          Sample
        </span>
      </div>

      <div className="relative mt-3.5 overflow-hidden rounded-[22px] bg-forest p-4 text-white">
        <p className="relative text-[10.5px] text-on-dark-muted">Wallet balance</p>
        <p className="relative mt-0.5 text-[22px] font-extrabold tracking-tight">₦482,750.00</p>
        <p className="relative mt-1 text-[10.5px] text-growth-on-dark">
          + ₦96,400 from 2 trades today
        </p>
      </div>

      <div className="mt-3.5 grid grid-cols-4 gap-2 text-center">
        {actions.map((a) => (
          <span key={a.label} className="flex flex-col items-center gap-1">
            <span className="flex size-10 items-center justify-center rounded-2xl bg-mist text-forest">
              <Icon name={a.icon} className="size-[18px]" />
            </span>
            <span className="text-[10px] font-semibold text-ink">{a.label}</span>
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-[13px] font-bold text-ink">Popular cards</span>
        <span className="text-[10.5px] font-semibold text-growth-text">See all</span>
      </div>
      <ul className="mt-1.5 divide-y divide-line">
        {rows.map((r) => (
          <li key={r.brand} className="flex items-center gap-2.5 py-2">
            <BrandBubble
              brand={r.brand}
              image={images[`${r.brand}|us`]}
              size={30}
              className="!shadow-none"
            />
            <span className="min-w-0 flex-1">
              <span className="block truncate font-semibold text-ink">{r.brand}</span>
              <span className="block truncate text-[10px] text-ink-muted">{r.region}</span>
            </span>
            <span className="rounded-full bg-growth-soft px-2 py-0.5 text-[10px] font-bold text-growth-text">
              Live rate
            </span>
          </li>
        ))}
      </ul>
      <TabBar />
    </div>
  );
}

export function SignUpScreen() {
  return (
    <div className="px-5 pt-6 text-[12px]">
      <Mark size={34} />
      <p className="mt-4 text-[18px] font-extrabold tracking-tight text-forest">
        Create your account
      </p>
      <p className="mt-1 text-ink-muted">It takes about two minutes.</p>
      {["Full name", "Phone number", "Email address"].map((f, i) => (
        <div key={f} className="mt-3">
          <span className="text-[10.5px] font-semibold text-ink-muted">{f}</span>
          <div className="mt-1 flex h-10 items-center rounded-xl border border-line px-3 text-ink">
            {["Ada Okafor", "+234 801 234 5678", "ada@example.com"][i]}
          </div>
        </div>
      ))}
      <div className="mt-3 flex items-center gap-2 rounded-xl bg-mist p-3 text-[11px] text-ink-muted">
        <Icon name="lock" className="size-4 text-growth-text" /> You&apos;ll set a PIN next
      </div>
      <span className="mt-4 flex h-11 items-center justify-center rounded-xl bg-forest font-bold text-white">
        Continue
      </span>
    </div>
  );
}

export function ChooseCardScreen({ images = {} }: { images?: Imgs }) {
  const brands = [
    "Amazon",
    "Apple",
    "Steam",
    "Google Play",
    "Xbox",
    "Razer Gold",
    "eBay",
    "Sephora",
    "Nike",
  ];
  return (
    <div className="px-4 pt-4 text-[12px]">
      <p className="text-[16px] font-extrabold tracking-tight text-forest">Sell a gift card</p>
      <div className="mt-3 flex h-9 items-center gap-2 rounded-full bg-mist px-3 text-ink-muted">
        <Icon name="search" className="size-4" /> Search 18 cards
      </div>
      <div className="mt-3 flex gap-1.5 text-[10.5px] font-semibold">
        {["US", "UK", "Canada", "Europe"].map((r, i) => (
          <span
            key={r}
            className={`rounded-full px-2.5 py-1 ${i === 0 ? "bg-forest text-white" : "bg-mist text-forest"}`}
          >
            {r}
          </span>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {brands.map((b, i) => (
          <span
            key={b}
            className={`flex flex-col items-center gap-1.5 rounded-2xl p-2 ${i === 0 ? "bg-growth-soft ring-2 ring-growth" : ""}`}
          >
            <BrandBubble brand={b} image={images[`${b}|us`]} size={40} className="!shadow-none" />
            <span className="w-full truncate text-center text-[10px] font-semibold text-ink">
              {b}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function ReviewScreen() {
  return (
    <div className="px-4 pt-4 text-[12px]">
      <p className="text-[16px] font-extrabold tracking-tight text-forest">Review your trade</p>
      <div className="mt-3 rounded-2xl border border-line p-3.5">
        <p className="text-[10.5px] text-ink-muted">Card</p>
        <p className="font-bold text-ink">Amazon · United States</p>
        <p className="mt-2.5 text-[10.5px] text-ink-muted">Card value</p>
        <p className="text-[18px] font-extrabold text-ink">$200.00</p>
      </div>
      <dl className="mt-3 space-y-2 rounded-2xl bg-mist p-3.5">
        <div className="flex justify-between">
          <dt className="text-ink-muted">Rate</dt>
          <dd className="font-semibold">Shown live</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-ink-muted">Fee</dt>
          <dd className="font-semibold">Shown here</dd>
        </div>
        <div className="flex justify-between border-t border-line pt-2">
          <dt className="font-bold text-forest">You receive</dt>
          <dd className="font-extrabold text-forest">₦ …</dd>
        </div>
      </dl>
      <p className="mt-3 flex items-center gap-1.5 text-[10.5px] text-ink-muted">
        <Icon name="clock" className="size-4" /> This rate is held for a few minutes
      </p>
      <span className="mt-4 flex h-11 items-center justify-center rounded-xl bg-growth font-bold text-forest-deep">
        Confirm and submit
      </span>
    </div>
  );
}

export function TrackScreen() {
  const steps = [
    ["Submitted", "10:02"],
    ["Card checked", "10:06"],
    ["Confirmed", "10:09"],
    ["Wallet credited", "10:09"],
  ];
  return (
    <div className="px-4 pt-4 text-[12px]">
      <p className="text-[16px] font-extrabold tracking-tight text-forest">Trade BT-0193</p>
      <p className="text-[10.5px] text-ink-muted">Amazon · United States · $200</p>
      <ol className="relative mt-4 space-y-4 pl-6">
        <span aria-hidden="true" className="absolute top-1 bottom-1 left-[7px] w-0.5 bg-growth" />
        {steps.map(([s, t]) => (
          <li key={s} className="relative flex items-center justify-between">
            <span className="absolute -left-6 flex size-4 items-center justify-center rounded-full bg-growth text-forest-deep">
              <Icon name="check" className="size-3" />
            </span>
            <span className="font-semibold text-ink">{s}</span>
            <span className="text-[10.5px] text-ink-muted">{t}</span>
          </li>
        ))}
      </ol>
      <div className="mt-5 rounded-2xl bg-forest p-4 text-white">
        <p className="text-[10.5px] text-on-dark-muted">Added to your wallet</p>
        <p className="text-[20px] font-extrabold">₦ credited</p>
      </div>
      <span className="mt-3 flex h-11 items-center justify-center rounded-xl border border-line font-bold text-forest">
        Withdraw to bank
      </span>
    </div>
  );
}
