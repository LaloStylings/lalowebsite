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
} from "@/components/sections/custom-jewelry/CustomJewelrySections";
import { QuoteBuilder } from "@/components/sections/custom-jewelry/QuoteBuilder";
import { JsonLd } from "@/components/seo/JsonLd";
import { dictionaryFor, getDictionary, getLocale } from "@/i18n/dictionaries";
import { alternates } from "@/i18n/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { meta } = dictionaryFor(locale);
  return {
    title: { absolute: meta.customJewelry.title },
    description: meta.customJewelry.description,
    alternates: alternates(locale, "/custom-jewelry"),
    openGraph: { images: ["/images/custom-jewelry/custom-jewelry-hero-poster.jpg"] },
  };
}

/** Custom Jewelry landing (rebuilt from mkt.lalostylings.com): its own header and footer, 12 sections. */
export default async function CustomJewelryPage() {
  const { customJewelry: t } = await getDictionary();
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faq.items.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
  };

  return (
    <>
      <JsonLd data={faqJsonLd} />
      <CustomJewelryHeader nav={t.nav} startMyDesign={t.startMyDesign} />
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
