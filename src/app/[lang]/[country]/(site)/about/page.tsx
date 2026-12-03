import type { Metadata } from "next";
import { AboutBanner, AboutFaq, AboutImageBanner, AboutStatement } from "@/components/sections/about/AboutSections";
import { JsonLd } from "@/components/seo/JsonLd";
import { dictionaryFor, getDictionary, getLocale } from "@/i18n/dictionaries";
import { alternates } from "@/i18n/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { meta } = dictionaryFor(locale);
  return { title: meta.about.title, description: meta.about.description, alternates: alternates(locale, "/about") };
}

export default async function AboutPage() {
  const { about } = await getDictionary();

  /** FAQPage structured data built from the same text the accordion shows. */
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: about.faq.flatMap((group) =>
      group.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer.map((paragraph) => paragraph.join(" ")).join(" ") },
      })),
    ),
  };

  return (
    <main id="main">
      <JsonLd data={faqJsonLd} />
      <AboutBanner />
      <AboutStatement />
      <AboutImageBanner />
      <AboutFaq />
    </main>
  );
}
