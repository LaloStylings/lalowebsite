import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Logo } from "@/components/layout/Logo";
import { Button, Container, Heading, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Thank You",
  description: "We received your request. One of our master jewelers will contact you within 24 hours.",
  robots: { index: false, follow: true },
};

const nav = [
  { label: "What We Create", href: "/custom-jewelry#what-we-create" },
  { label: "The Process", href: "/custom-jewelry#process" },
  { label: "Our Story", href: "/custom-jewelry#story" },
  { label: "Our Creations", href: "/custom-jewelry#gallery" },
];

const steps = [
  {
    title: "1. We Review Your Request",
    text: "Our team carefully reviews every detail you shared to match you with the right artisan.",
    image: "/images/thankyou/thankyou-step-1.jpg",
    alt: "A jeweler reviewing a custom ring design",
  },
  {
    title: "2. An Expert Reaches Out",
    text: "Within 24 hours, one of our master jewelers will contact you directly to schedule your complimentary consultation.",
    image: "/images/thankyou/thankyou-step-2.jpg",
    alt: "A master jeweler on a call with a client",
  },
  {
    title: "3. We Start Creating Together",
    text: "From your first sketch to the final piece, your vision becomes a masterpiece.",
    image: "/images/thankyou/thankyou-step-3.jpg",
    alt: "A custom ring being handcrafted at the bench",
  },
];

/** Confirmation page of the custom jewelry flow: its own header, 3 sections, then the site footer. */
export default function ThankYouPage() {
  return (
    <>
      {/* S1: own header */}
      <header data-tone="brand" className="bg-brand text-cream">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-4">
          <Link href="/" className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-taupe">
            <Logo tone="light" className="w-40 md:w-52" />
          </Link>
          <nav aria-label="Custom jewelry" className="order-last w-full md:order-none md:w-auto">
            <ul className="flex flex-wrap gap-x-8 gap-y-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-small transition-colors hover:text-taupe focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Button href="/custom-jewelry#start">START YOUR PROJECT</Button>
        </Container>
      </header>

      <main id="main">
        {/* S2: confirmation hero */}
        <section data-tone="brand" aria-labelledby="thanks-title" className="relative overflow-hidden text-cream">
          <Image src="/images/thankyou/thankyou-hero.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-brand/80" />
          <Container className="relative flex min-h-96 flex-col items-center justify-center gap-8 py-section text-center">
            <Heading level={1} id="thanks-title">
              YOUR VISION IS IN GOOD HANDS
            </Heading>
            <p className="max-w-2xl text-h4">We&apos;ve received your request and can&apos;t wait to bring your story to life.</p>
            <Button href="/">RETURN TO HOMEPAGE</Button>
          </Container>
        </section>

        {/* S3: what happens next */}
        <Section aria-labelledby="next-title">
          <Container>
            <Heading level={2} id="next-title" className="text-center">
              What Happens Next?
            </Heading>
            <ol className="mt-14 grid gap-12 md:grid-cols-3">
              {steps.map((step) => (
                <li key={step.title} className="text-center">
                  <div className="relative aspect-square">
                    <Image src={step.image} alt={step.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-contain" />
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
