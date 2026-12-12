import { giftCards, regions } from "@/content/cards";
import type { RatesPayload } from "@/lib/rates";
import { BrandBubble } from "./BrandBubble";

const featured = ["Apple", "Steam", "Razer Gold", "Xbox", "Amazon", "Google Play"];

function formatNgn(value: string) {
  const [w = "0", f = ""] = value.split(".");
  return `₦${w.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${f ? "." + f.slice(0, 2).padEnd(2, "0") : ""}`;
}

export function Rates({
  images,
  rates,
}: {
  images: Record<string, string>;
  rates: RatesPayload | null;
}) {
  const rows = featured
    .map((b) => giftCards.find((c) => c.brand === b))
    .filter((c): c is NonNullable<typeof c> => Boolean(c && c.sell));
  const lookup = new Map(rates?.rates.map((r) => [`${r.brand}|${r.region}`, r.ngnPerUnit]) ?? []);

  return (
    <section id="rates" className="relative overflow-hidden bg-forest py-20 text-white sm:py-28">
      <div className="container-page relative">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-[2rem] leading-[1.05] font-extrabold tracking-[-0.03em] sm:text-[2.6rem] lg:text-[3.25rem]">
              Gift card rates by country
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-on-dark-muted">
              The same brand pays differently in each country, so pick the country on your card.
              {rates ? " Rates shown are per unit of the card's currency." : ""}
            </p>
          </div>
          <p className="text-sm text-on-dark-muted">
            {rates
              ? `Updated ${new Date(rates.updatedAt).toLocaleString("en-NG", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Lagos" })}`
              : "Live naira rates appear here once Bates launches."}
          </p>
        </div>

        <div className="mt-10 overflow-x-auto rounded-[28px] border border-white/10 bg-white/[0.03]">
          <table className="w-full min-w-[760px] text-left">
            <caption className="sr-only">Gift card rates by brand and country</caption>
            <thead>
              <tr className="border-b border-white/10 text-sm text-on-dark-muted">
                <th scope="col" className="px-6 py-4 font-semibold">
                  Card
                </th>
                {regions.map((r) => (
                  <th key={r.id} scope="col" className="px-4 py-4 font-semibold">
                    {r.label} <span className="opacity-70">({r.currency})</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => (
                <tr
                  key={c.brand}
                  className="border-b border-white/10 last:border-0 hover:bg-white/[0.04]"
                >
                  <th scope="row" className="px-6 py-4">
                    <span className="flex items-center gap-3 text-[17px] font-bold">
                      <BrandBubble
                        brand={c.brand}
                        image={images[`${c.brand}|us`]}
                        size={36}
                        className="!shadow-none"
                      />
                      {c.brand}
                    </span>
                  </th>
                  {regions.map((r) => {
                    const supported = c.regions.includes(r.id);
                    const rate = lookup.get(`${c.brand}|${r.id}`);
                    return (
                      <td key={r.id} className="px-4 py-4">
                        {!supported ? (
                          <span className="text-sm text-on-dark-muted/70">Not offered</span>
                        ) : rate ? (
                          <span className="text-[17px] font-bold text-growth-on-dark">
                            {formatNgn(rate)}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-2 text-[15px] font-semibold text-white">
                            <span
                              className="size-2 rounded-full bg-growth-on-dark"
                              aria-hidden="true"
                            />
                            Available
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-on-dark-muted">
          Before you confirm any trade, the app shows the exact rate, any fee and the Naira
          you&apos;ll receive.
        </p>
      </div>
    </section>
  );
}
