import Image from "next/image";
import { Accordion, Container, Heading, Section } from "@/components/ui";
import { getDictionary } from "@/i18n/dictionaries";
import { RichLines } from "../shared/RichLines";

/** About S1: photo banner with the page title (h1) centered over a dark overlay. */
export async function AboutBanner() {
  const { about } = await getDictionary();
  return (
    <section className="relative flex aspect-video items-center justify-center overflow-hidden px-gutter md:aspect-banner">
      <Image
        src="/images/home/home-cta-jeweler.jpg"
        alt={about.bannerAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* Uniform overlay so the cream title passes AA over the brightest part of the photo */}
      <div aria-hidden="true" className="absolute inset-0 bg-ink/40" />
      <Heading level={1} className="relative text-center text-cream">
        {about.heading}
      </Heading>
    </section>
  );
}

/** About S2: brand statement in large centered type. */
export async function AboutStatement() {
  const { about } = await getDictionary();
  return (
    <Section>
      <Container>
        <p className="mx-auto max-w-4xl text-center text-h3 md:text-h2">
          {about.statement}
        </p>
      </Container>
    </Section>
  );
}

/** About S3: wide photo banner (Ristic rings). */
export async function AboutImageBanner() {
  const { about } = await getDictionary();
  return (
    <div className="relative aspect-video md:aspect-banner">
      <Image
        src="/images/about/about-banner.webp"
        alt={about.imageBannerAlt}
        fill
        sizes="100vw"
        className="object-cover"
      />
    </div>
  );
}

/** About S4: FAQ, title on the left and grouped accordions on the right. */
export async function AboutFaq() {
  const { about } = await getDictionary();
  return (
    <Section id="faqs" aria-labelledby="faqs-title" className="scroll-mt-24">
      <Container className="grid gap-10 lg:grid-cols-12">
        <Heading level={2} size="h2" id="faqs-title" className="lg:col-span-3">
          {about.faqTitle}
        </Heading>
        <div className="space-y-12 lg:col-span-9">
          {about.faq.map((group, g) => (
            <div key={group.title}>
              <Heading level={3} size="h4" className="mb-4">
                {group.title}
              </Heading>
              <Accordion
                items={group.items.map((item, i) => ({
                  id: `faq-${g}-${i}`,
                  title: item.question,
                  content: <RichLines paragraphs={item.answer} className="text-ink-muted" />,
                }))}
              />
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
