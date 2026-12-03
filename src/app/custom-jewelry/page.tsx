import type { Metadata } from "next";
import { CustomJewelryHeader } from "@/components/sections/custom-jewelry/CustomJewelryHeader";
import {
  CjClientStories,
  CjFaq,
  CjFinalCta,
  CjFooter,
  CjGallery,
  CjHero,
  CjProcess,
  CjStory,
  CjTrustBar,
  CjWhatWeCreate,
  CjWhyUs,
  cjFaq,
} from "@/components/sections/custom-jewelry/CustomJewelrySections";
import { JsonLd } from "@/components/seo/JsonLd";
import { QuoteBuilder } from "@/components/sections/custom-jewelry/QuoteBuilder";

export const metadata: Metadata = {
  title: { absolute: "Custom Fine Jewelry Handcrafted in Los Angeles | Lalo Stylings" },
  description:
    "Custom engagement rings, bespoke designs and heirloom redesigns, handcrafted by master jewelers in our Los Angeles studio. Free consultation, no obligation. 31 years of craftsmanship.",
  alternates: { canonical: "/custom-jewelry" },
  openGraph: { images: ["/images/custom-jewelry/custom-jewelry-hero-poster.jpg"] },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: cjFaq.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
};

/** Custom Jewelry landing (rebuilt from mkt.lalostylings.com): its own header and footer, 12 sections. */
export default function CustomJewelryPage() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <CustomJewelryHeader />
      <main id="main">
        <CjHero />
        <CjTrustBar />
        <CjWhatWeCreate />
        <CjStory />
        <CjProcess />
        <CjWhyUs />
        <CjClientStories />
        <CjGallery />
        <CjFaq />
        <CjFinalCta />
      </main>
      <CjFooter />
      <QuoteBuilder />
    </>
  );
}
