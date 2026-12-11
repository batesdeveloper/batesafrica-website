import { AppPreview } from "@/components/AppPreview";
import { BrandMarquee } from "@/components/BrandMarquee";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Marketplace } from "@/components/Marketplace";
import { Security } from "@/components/Security";
import { Usdt } from "@/components/Usdt";
import { WhyBates } from "@/components/WhyBates";
import { giftCards } from "@/content/cards";
import { faqGroups } from "@/content/faq";
import { cardImage, heroCardImages, usdtLogo } from "@/lib/media";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqGroups.flatMap((g) =>
    g.items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  ),
};

export default function Home() {
  // Owner-supplied images found in /public (see apps/web/MEDIA.md). Missing ones fall back to designed tiles.
  const images: Record<string, string> = {};
  for (const c of giftCards) {
    for (const r of c.regions) {
      const src = cardImage(c.brand, r);
      if (src) images[`${c.brand}|${r}`] = src;
    }
  }
  const usdt = usdtLogo();
  const heroCards = heroCardImages();

  return (
    <>
      <Header />
      <main id="main">
        <Hero cardImages={heroCards} usdtLogo={usdt} />
        <BrandMarquee />
        <HowItWorks />
        <Marketplace images={images} />
        <Usdt logo={usdt} />
        <WhyBates />
        <AppPreview />
        <Security />
        <Faq />
        <CtaBand />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
