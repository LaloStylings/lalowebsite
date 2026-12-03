import type { Metadata } from "next";
import { RichLines } from "@/components/sections/shared/RichLines";
import { Container, Heading, Section, Tabs } from "@/components/ui";
import { legalTabs } from "@/content/legals";

export const metadata: Metadata = {
  title: "Legal & Policies: Shipping, Returns, Repairs and Privacy",
  description: "Lalo Stylings terms of use, privacy, shipping and rates, repairs, and returns and exchanges policies.",
  alternates: { canonical: "/legals" },
};

export default function LegalsPage() {
  return (
    <main id="main">
      <Section flush className="pt-section">
        <Container>
          <Heading level={1}>Legal &amp; Policies</Heading>
        </Container>
      </Section>
      <Section flush className="pt-12 pb-section">
        <Container>
          <Tabs
            label="Legal & Policies"
            items={legalTabs.map((tab) => ({
              id: tab.id,
              label: tab.title,
              content: <RichLines paragraphs={tab.paragraphs} className="max-w-3xl" />,
            }))}
          />
        </Container>
      </Section>
    </main>
  );
}
