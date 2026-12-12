import { BrandMarquee } from "@/components/BrandMarquee";
import { Download } from "@/components/Download";
import { Faq } from "@/components/Faq";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Products } from "@/components/Products";
import { Rates } from "@/components/Rates";
import { Security } from "@/components/Security";
import { giftCards } from "@/content/cards";
import { faqGroups } from "@/content/faq";
import { cardImage, usdtLogo } from "@/lib/media";
import { getRates } from "@/lib/rates";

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

export default async function Home() {
  // Owner-supplied card images in /public/cards (see MEDIA.md). Missing ones fall back to monograms.
  const images: Record<string, string> = {};
  for (const c of giftCards) {
    for (const r of c.regions) {
      const src = cardImage(c.brand, r);
      if (src) images[`${c.brand}|${r}`] = src;
    }
  }
  const rates = await getRates();

  return (
    <>
      <Header />
      <main id="main">
        <Hero images={images} usdtLogo={usdtLogo()} />
        <BrandMarquee images={images} />
        <Products images={images} usdtLogo={usdtLogo()} />
        <Rates images={images} rates={rates} />
        <Features />
        <HowItWorks images={images} />
        <Security />
        <Faq />
        <Download images={images} />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
