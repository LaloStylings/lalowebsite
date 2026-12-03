import Image from "next/image";
import { Accordion, Container, Heading, Section } from "@/components/ui";
import { Logo } from "@/components/layout/Logo";
import { faqGroups } from "@/content/faq";
import { RichLines } from "../shared/RichLines";

/** About S1: photo banner with the white logo on top. */
export function AboutBanner() {
  return (
    <section className="relative flex aspect-video justify-center overflow-hidden md:aspect-banner">
      <Image
        src="/images/home/home-cta-jeweler.jpg"
        alt="A jeweler setting a precious stone"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <h1 className="relative pt-6">
        <span className="sr-only">About Lalo Stylings</span>
        <Logo tone="light" className="w-56 md:w-80" priority />
      </h1>
    </section>
  );
}

/** About S2: brand statement in large centered type. */
export function AboutStatement() {
  return (
    <Section>
      <Container>
        <p className="mx-auto max-w-4xl text-center text-h3 md:text-h2">
          We craft one-of-a-kind pieces with intention. Each is created to tell stories, mark meaningful moments and
          reflect the soul of the wearer. Our jewelry is a form of art where emotion, design, and fine materials come
          together in perfect harmony. We recently launched “Ristic”, a collection inspired by the raw beauty of
          nature: a tribute to all things organic, majestic and everlasting. Here at Lalo Stylings it’s more than just
          jewelry: we create timeless symbols that speak from the heart.
        </p>
      </Container>
    </Section>
  );
}

/** About S3: wide photo banner (Ristic rings). */
export function AboutImageBanner() {
  return (
    <div className="relative aspect-video md:aspect-banner">
      <Image
        src="/images/about/about-banner.webp"
        alt="Two Ristic rings with gemstones on a wooden surface"
        fill
        sizes="100vw"
        className="object-cover"
      />
    </div>
  );
}

/** About S4: FAQ, title on the left and grouped accordions on the right. */
export function AboutFaq() {
  return (
    <Section id="faqs" aria-labelledby="faqs-title" className="scroll-mt-24">
      <Container className="grid gap-10 lg:grid-cols-12">
        <Heading level={2} size="h2" id="faqs-title" className="lg:col-span-3">
          FREQUENTLY ASKED QUESTIONS
        </Heading>
        <div className="space-y-12 lg:col-span-9">
          {faqGroups.map((group, g) => (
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
