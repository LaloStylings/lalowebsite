import type { Metadata } from "next";
import { AboutBanner, AboutFaq, AboutImageBanner, AboutStatement } from "@/components/sections/about/AboutSections";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqGroups } from "@/content/faq";

export const metadata: Metadata = {
  title: "About Us and FAQs",
  description:
    "Lalo Stylings crafts one-of-a-kind fine jewelry with intention in Los Angeles. Read our story and answers about payment, made-to-order timing, diamonds, packaging and privacy.",
  alternates: { canonical: "/about" },
};

/** FAQPage structured data built from the same text the accordion shows. */
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqGroups.flatMap((group) =>
    group.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer.map((paragraph) => paragraph.join(" ")).join(" ") },
    })),
  ),
};

export default function AboutPage() {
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
