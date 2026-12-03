import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/client";
import { Footer } from "@/components/layout/Footer";
import { Logo } from "@/components/layout/Logo";
import { Button, Container, Heading, Section } from "@/components/ui";
import { dictionaryFor, getDictionary, getLocale } from "@/i18n/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = dictionaryFor(await getLocale());
  return { title: meta.thankYou.title, description: meta.thankYou.description, robots: { index: false, follow: true } };
}

const nav = [
  { key: "whatWeCreate", href: "/custom-jewelry#what-we-create" },
  { key: "process", href: "/custom-jewelry#process" },
  { key: "story", href: "/custom-jewelry#story" },
  { key: "creations", href: "/custom-jewelry#gallery" },
] as const;

/** Photos of the three steps, in the dictionary's order. */
const stepImages = [1, 2, 3].map((n) => `/images/thankyou/thankyou-step-${n}.jpg`);


/** Confirmation page of the custom jewelry flow: its own header, 3 sections, then the site footer. */
export default async function ThankYouPage() {
  const { thankYou: t } = await getDictionary();
  return (
    <>
      {/* S1: own header */}
      <header data-tone="brand" className="bg-brand text-cream">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-4">
          <Link href="/" className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-taupe">
            <Logo tone="light" className="w-40 md:w-52" />
          </Link>
          <nav aria-label={t.navLabel} className="order-last w-full md:order-none md:w-auto">
            <ul className="flex flex-wrap gap-x-8 gap-y-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-small transition-colors hover:text-taupe focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe"
                  >
                    {t.nav[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Button href="/custom-jewelry#start">{t.startProject}</Button>
        </Container>
      </header>

      <main id="main">
        {/* S2: confirmation hero */}
        <section data-tone="brand" aria-labelledby="thanks-title" className="relative overflow-hidden text-cream">
          <Image src="/images/thankyou/thankyou-hero.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-brand/80" />
          <Container className="relative flex min-h-96 flex-col items-center justify-center gap-8 py-section text-center">
            <Heading level={1} id="thanks-title">
              {t.title}
            </Heading>
            <p className="max-w-2xl text-h4">{t.text}</p>
            <Button href="/">{t.returnHome}</Button>
          </Container>
        </section>

        {/* S3: what happens next */}
        <Section aria-labelledby="next-title">
          <Container>
            <Heading level={2} id="next-title" className="text-center">
              {t.nextTitle}
            </Heading>
            <ol className="mt-14 grid gap-12 md:grid-cols-3">
              {t.steps.map((step, i) => (
                <li key={step.title} className="text-center">
                  <div className="relative aspect-square">
                    <Image src={stepImages[i]} alt={step.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-contain" />
                  </div>
                  <Heading level={3} size="h4" className="mt-6">
                    {step.title}
                  </Heading>
                  <p className="mt-3 text-ink-muted">{step.text}</p>
                </li>
              ))}
            </ol>
          </Container>
        </Section>
      </main>

      <Footer />
    </>
  );
}
