import Link from "next/link";
import { site } from "@/content/site";
import { Logo } from "./Logo";

const columns = [
  {
    title: "Product",
    links: [
      { href: "/#gift-cards", label: "Gift cards" },
      { href: "/#usdt", label: "USDT" },
      { href: "/#app", label: "The app" },
      { href: "/#how-it-works", label: "How it works" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "/#faq", label: "FAQ" },
      { href: "/#security", label: "Security" },
      { href: `mailto:${site.supportEmail}`, label: "Email support" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/legal/terms", label: "Terms and conditions" },
      { href: "/legal/privacy", label: "Privacy policy" },
      { href: "/legal/risk", label: "Risk disclosure" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-forest-deep text-white">
      <div className="container-page grid gap-12 py-16 lg:grid-cols-[1.3fr_2fr]">
        <div>
          <Logo tone="dark" />
          <p className="mt-5 max-w-sm leading-relaxed text-on-dark-muted">{site.description}</p>
          <dl className="mt-6 space-y-1.5 text-[15px] text-on-dark-muted">
            <div>
              <dt className="sr-only">Email</dt>
              <dd>{site.supportEmail}</dd>
            </div>
            <div>
              <dt className="sr-only">Phone</dt>
              <dd>{site.supportPhone}</dd>
            </div>
          </dl>
          <ul className="mt-6 flex flex-wrap gap-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-4 text-sm text-on-dark-muted hover:border-white/40 hover:text-white"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {columns.map((c) => (
            <div key={c.title}>
              <h2 className="text-sm font-bold tracking-wide text-white uppercase">{c.title}</h2>
              <ul className="mt-4 space-y-1">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="inline-flex min-h-10 items-center text-on-dark-muted hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-7 text-sm text-on-dark-muted md:flex-row md:items-start md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.company}. {site.companyDetails}
          </p>
          <p className="max-w-xl md:text-right">
            Gift-card and digital-asset prices can change. USDT services are offered only where
            permitted. Read the risk disclosure before you trade.
          </p>
        </div>
      </div>
    </footer>
  );
}
