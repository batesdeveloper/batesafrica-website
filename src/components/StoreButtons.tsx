import { Icon } from "./Icon";

/** App store buttons. Disabled until the app is published; swap href in when live. */
export function StoreButtons({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const base =
    tone === "dark"
      ? "bg-forest text-white hover:bg-forest-soft"
      : "bg-white text-forest ring-1 ring-line hover:ring-forest/30";
  const stores = [
    { name: "Google Play", note: "Coming soon on" },
    { name: "App Store", note: "Coming soon on" },
  ];
  return (
    <div className="flex flex-wrap gap-3">
      {stores.map((s) => (
        <span
          key={s.name}
          aria-disabled="true"
          className={`inline-flex min-h-14 cursor-default items-center gap-3 rounded-2xl px-5 transition-colors ${base}`}
        >
          <Icon name="phone" className="size-6 shrink-0" />
          <span className="text-left leading-tight">
            <span className="block text-[11px] font-medium opacity-80">{s.note}</span>
            <span className="block text-[17px] font-bold">{s.name}</span>
          </span>
        </span>
      ))}
    </div>
  );
}
