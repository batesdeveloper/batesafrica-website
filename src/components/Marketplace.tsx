"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useId, useMemo, useState } from "react";
import { cardsForRegion, regions, type RegionId } from "@/content/cards";
import { paletteFor } from "./GiftCardArt";
import { Icon } from "./Icon";
import { TiltCard } from "./TiltCard";

export function Marketplace({ images = {} }: { images?: Record<string, string> }) {
  const [region, setRegion] = useState<RegionId>("us");
  const [query, setQuery] = useState("");
  const searchId = useId();
  const active = regions.find((r) => r.id === region)!;

  const cards = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cardsForRegion(region).filter((c) => !q || c.brand.toLowerCase().includes(q));
  }, [region, query]);

  return (
    <section id="gift-cards" className="bg-mist py-20 sm:py-28">
      <div className="container-page">
        <div className="reveal flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Gift card marketplace</p>
            <h2 className="section-title mt-3">Cards organised by country</h2>
            <p className="lead mt-4">
              Choose the country on your card, then the brand. Live rates and amounts are shown in
              the app at the moment you trade.
            </p>
          </div>
          <div className="relative w-full lg:max-w-xs">
            <label htmlFor={searchId} className="sr-only">
              Search gift cards
            </label>
            <Icon
              name="search"
              className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-ink-muted"
            />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search a card"
              className="h-12 w-full rounded-full border border-line bg-white pr-4 pl-11 text-base text-ink placeholder:text-ink-muted focus:border-growth focus:outline-none"
            />
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Card region"
          className="mt-10 -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {regions.map((r) => {
            const selected = r.id === region;
            return (
              <button
                key={r.id}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls="card-grid"
                onClick={() => setRegion(r.id)}
                className={`relative min-h-11 shrink-0 rounded-full px-5 text-[15px] font-semibold transition-colors ${
                  selected ? "text-white" : "bg-white text-forest hover:bg-growth-soft"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="region-pill"
                    className="absolute inset-0 rounded-full bg-forest"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative">
                  {r.label} <span className="opacity-70">· {r.currency}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="card-grid"
          role="tabpanel"
          aria-label={`${active.label} gift cards`}
          className="mt-8"
        >
          <motion.ul
            layout
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {cards.map((c) => {
                const p = paletteFor(c.brand);
                const photo = images[`${c.brand}|${region}`];
                return (
                  <motion.li
                    key={`${region}-${c.brand}`}
                    layout
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.25 }}
                    whileHover={{ y: -6 }}
                    className="group rounded-[20px] bg-white p-2.5 shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-lift)]"
                  >
                    <TiltCard>
                      {photo ? (
                        <div className="relative aspect-[1.586] overflow-hidden rounded-[14px] bg-mist">
                          <Image
                            src={photo}
                            alt={`${c.brand} ${active.label} gift card`}
                            fill
                            sizes="(min-width: 1024px) 270px, (min-width: 640px) 30vw, 45vw"
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div
                          className="relative flex aspect-[1.586] flex-col justify-between overflow-hidden rounded-[14px] p-3.5 sm:p-4"
                          style={{ background: p.bg, color: p.fg }}
                        >
                          <span
                            aria-hidden="true"
                            className="absolute -right-8 -bottom-10 size-28 rounded-full opacity-[0.12]"
                            style={{ border: `18px solid ${p.fg}` }}
                          />
                          <span
                            className="text-[11px] font-semibold tracking-[0.14em] uppercase"
                            style={{ color: p.sub }}
                          >
                            {active.currency}
                          </span>
                          <span className="relative text-lg leading-tight font-extrabold tracking-[-0.02em] sm:text-xl">
                            {c.brand}
                          </span>
                        </div>
                      )}
                    </TiltCard>
                    <div className="flex items-center justify-between gap-2 px-1.5 pt-3 pb-1">
                      <span className="hidden truncate text-sm text-ink-muted min-[480px]:block">
                        {c.category}
                      </span>
                      <span className="flex shrink-0 gap-1">
                        {c.buy && (
                          <span className="rounded-full bg-growth-soft px-2 py-0.5 text-xs font-semibold text-growth-text">
                            Buy
                          </span>
                        )}
                        {c.sell && (
                          <span className="rounded-full bg-forest px-2 py-0.5 text-xs font-semibold text-white">
                            Sell
                          </span>
                        )}
                      </span>
                    </div>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </motion.ul>
          {cards.length === 0 && (
            <p className="mt-6 rounded-2xl bg-white p-6 text-center text-ink-muted">
              No {active.label} card matches “{query}”. Try another name or region.
            </p>
          )}
          <p className="mt-8 text-sm text-ink-muted">
            Brand names belong to their owners and are shown to describe the cards you can trade.
            Availability can change; the app always shows the current list.
          </p>
        </div>
      </div>
    </section>
  );
}
