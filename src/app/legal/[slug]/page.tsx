import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Logo } from "@/components/Logo";

const pages = {
  terms: { title: "Terms and conditions", summary: "The rules for using Bates and its services." },
  privacy: {
    title: "Privacy policy",
    summary:
      "How Bates collects, uses and protects personal data under the Nigeria Data Protection Act 2023.",
  },
  risk: {
    title: "Risk disclosure",
    summary: "The risks of trading gift cards and digital assets such as USDT.",
  },
} as const;

type Slug = keyof typeof pages;

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = pages[slug as Slug];
  return page ? { title: page.title, description: page.summary, robots: { index: false } } : {};
}

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = pages[slug as Slug];
  if (!page) notFound();

  return (
    <main className="min-h-screen bg-mist">
      <div className="bg-forest py-6">
        <div className="container-page">
          <Link href="/" aria-label="Bates home">
            <Logo tone="dark" />
          </Link>
        </div>
      </div>
      <article className="container-page max-w-3xl py-16">
        <h1 className="text-4xl font-extrabold tracking-[-0.02em] text-forest">{page.title}</h1>
        <p className="lead mt-4">{page.summary}</p>
        <div className="mt-10 rounded-[var(--radius-card)] border border-gold/60 bg-white p-7">
          <p className="font-semibold text-forest">This document is being prepared.</p>
          <p className="mt-2 leading-relaxed text-ink-muted">
            The final text will be written and reviewed by Bates&apos; legal counsel before the
            platform launches. Until then, please contact support with any question.
          </p>
        </div>
        <Link href="/" className="btn-dark mt-10">
          Back to home
        </Link>
      </article>
    </main>
  );
}
