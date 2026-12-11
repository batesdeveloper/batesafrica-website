import { faqGroups } from "@/content/faq";
import { Icon } from "./Icon";

export function Faq() {
  return (
    <section id="faq" className="bg-mist py-20 sm:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.5fr]">
        <div className="reveal">
          <p className="eyebrow">FAQ</p>
          <h2 className="section-title mt-3">Questions, answered</h2>
          <p className="lead mt-4">
            Can&apos;t find what you need? Reach our support team using the details below.
          </p>
        </div>
        <div className="space-y-10">
          {faqGroups.map((g) => (
            <div key={g.title} className="reveal">
              <h3 className="text-sm font-bold tracking-wide text-growth-text uppercase">
                {g.title}
              </h3>
              <div className="mt-3 divide-y divide-line overflow-hidden rounded-[var(--radius-card)] bg-white shadow-[var(--shadow-card)]">
                {g.items.map((f) => (
                  <details key={f.q} className="group">
                    <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-left text-[17px] font-semibold text-forest hover:bg-mist/60">
                      {f.q}
                      <span className="faq-icon flex size-8 shrink-0 items-center justify-center rounded-full bg-growth-soft text-growth-text transition-transform duration-300">
                        <Icon name="plus" className="size-4" />
                      </span>
                    </summary>
                    <p className="px-6 pb-6 leading-relaxed text-ink-muted">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
