import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Logo } from "@/components/Logo";
import { legal } from "@/content/legal";

type Slug = keyof typeof legal;

export function generateStaticParams() {
  return Object.keys(legal).map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = legal[slug as Slug];
  return doc
    ? { title: doc.title, description: doc.summary, alternates: { canonical: `/legal/${slug}` } }
    : {};
}

const others: { slug: Slug; label: string }[] = [
  { slug: "terms", label: "Terms and conditions" },
  { slug: "privacy", label: "Privacy policy" },
  { slug: "risk", label: "Risk disclosure" },
];

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = legal[slug as Slug];
  if (!doc) notFound();

  return (
    <main className="min-h-screen bg-white">
      <header className="border-b border-line">
        <div className="container-page flex h-[72px] items-center justify-between">
          <Link href="/" aria-label="Bates home" className="rounded-lg">
            <Logo />
          </Link>
          <Link href="/" className="btn-ghost min-h-11 text-[15px]">
            Back to home
          </Link>
        </div>
      </header>

      <div className="container-page grid gap-12 py-14 lg:grid-cols-[220px_1fr] lg:py-20">
        <nav aria-label="Legal documents" className="lg:sticky lg:top-10 lg:self-start">
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/legal/${o.slug}`}
                  aria-current={o.slug === slug ? "page" : undefined}
                  className={`inline-flex min-h-11 items-center rounded-lg px-3 text-[15px] font-semibold ${
                    o.slug === slug
                      ? "bg-growth-soft text-growth-text"
                      : "text-ink-muted hover:text-forest"
                  }`}
                >
                  {o.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <article className="max-w-[68ch]">
          <h1 className="text-[2.4rem] leading-tight font-extrabold tracking-[-0.03em] text-forest sm:text-5xl">
            {doc.title}
          </h1>
          <p className="lead mt-4">{doc.summary}</p>
          <p className="mt-3 text-sm text-ink-muted">Last updated: {doc.updated}</p>

          <div className="mt-8 rounded-2xl border border-gold/60 bg-[#FFF8E3] p-5 text-[15px] leading-relaxed text-[#5c4a1a]">
            Draft for legal review. This document is not yet in force and will be finalised by our
            lawyers before Bates launches.
          </div>

          {doc.sections.map((s, i) => (
            <section key={s.heading} className="mt-10">
              <h2 className="text-xl font-bold text-forest">
                {i + 1}. {s.heading}
              </h2>
              {s.paragraphs.map((p) => (
                <p key={p} className="mt-3 leading-[1.7] text-ink">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}
