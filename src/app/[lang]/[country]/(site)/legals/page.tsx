import type { Metadata } from "next";
import { RichLines } from "@/components/sections/shared/RichLines";
import { Container, Heading, Section, Tabs } from "@/components/ui";
import { dictionaryFor, getDictionary, getLocale } from "@/i18n/dictionaries";
import { alternates } from "@/i18n/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { meta } = dictionaryFor(locale);
  return { title: meta.legals.title, description: meta.legals.description, alternates: alternates(locale, "/legals") };
}

export default async function LegalsPage() {
  const { legals } = await getDictionary();
  return (
    <main id="main">
      <Section flush className="pt-section">
        <Container>
          <Heading level={1}>{legals.title}</Heading>
        </Container>
      </Section>
      <Section flush className="pt-12 pb-section">
        <Container>
          <Tabs
            label={legals.title}
            items={legals.tabs.map((tab) => ({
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
