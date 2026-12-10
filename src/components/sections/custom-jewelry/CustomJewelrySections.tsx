import Image from "next/image";
import { Accordion, Button, Container, Eyebrow, Heading, Section } from "@/components/ui";
import { Logo } from "@/components/layout/Logo";
import { contact, social } from "@/lib/site";
import { Link } from "@/i18n/client";
import { getDictionary } from "@/i18n/dictionaries";
import { BackgroundVideo } from "../shared/BackgroundVideo";

const IMG = "/images/custom-jewelry";

/** S2: full-screen hero with background video. */
export async function CjHero() {
  const { customJewelry: t } = await getDictionary();
  return (
    <section id="top" data-tone="brand" className="relative flex min-h-svh items-center overflow-hidden bg-brand text-cream">
      <BackgroundVideo src="/video/custom-jewelry-hero.mp4" poster={`${IMG}/custom-jewelry-hero-poster.jpg`} />
      <div aria-hidden="true" className="absolute inset-0 bg-ink/50" />
      <Container className="relative flex flex-col items-center pt-32 pb-16 text-center">
        <Eyebrow>{t.hero.eyebrow}</Eyebrow>
        <Heading level={1} size="display" className="mt-6 max-w-4xl">
          {t.hero.title}
        </Heading>
        <p className="mt-8 max-w-2xl">
          {t.hero.text}
        </p>
        <Button href="#start" className="mt-10">
          {t.hero.cta}
        </Button>
      </Container>
    </section>
  );
}

/** S3: trust bar, four figures. */
export async function CjTrustBar() {
  const { customJewelry: t } = await getDictionary();
  return (
    <section aria-label={t.trust.label} className="border-b border-line bg-white py-14">
      <Container>
        <ul className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {t.trust.items.map((item) => (
            <li key={item.value}>
              <p className="font-display text-h3 uppercase tracking-heading text-brand">{item.value}</p>
              {item.label ? <p className="mt-2 text-small text-ink-muted">{item.label}</p> : null}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function SectionIntro({ eyebrow, title, intro, id, align = "center" }: { eyebrow: string; title: string; intro?: string; id: string; align?: "center" | "left" }) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <Heading level={2} id={id} className="mt-4">
        {title}
      </Heading>
      {intro ? <p className="mt-6 text-ink-muted in-data-[tone=brand]:text-cream">{intro}</p> : null}
    </div>
  );
}

/** Photos of the four "What we create" cards, in the dictionary's order. */
const creationImages = ["bespoke", "engagement", "re-create", "bracelets"].map((name) => `${IMG}/custom-jewelry-${name}.webp`);

/** S4: what we create, four cards with a 4:3 photo. */
export async function CjWhatWeCreate() {
  const { customJewelry: t } = await getDictionary();
  return (
    <Section tone="cream" id="what-we-create" aria-labelledby="create-title" className="scroll-mt-20">
      <Container>
        <SectionIntro
          id="create-title"
          eyebrow={t.create.eyebrow}
          title={t.create.title}
          intro={t.create.intro}
        />
        <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {t.create.items.map((item, i) => (
            <li key={item.title} className="text-center">
              <div className="relative aspect-4/3 overflow-hidden">
                <Image src={creationImages[i]} alt={item.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              <Heading level={3} size="h4" className="mt-6">
                {item.title}
              </Heading>
              <p className="mt-3 text-small text-ink-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

/** S5: our story, text and a 4:5 photo side by side. */
export async function CjStory() {
  const { customJewelry: t } = await getDictionary();
  return (
    <Section id="story" aria-labelledby="story-title" className="scroll-mt-20">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionIntro id="story-title" eyebrow={t.story.eyebrow} title={t.story.title} align="left" />
          <div className="mt-6 space-y-4 text-ink-muted">
            {t.story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Button href="#start" variant="secondary" className="mt-8">
            {t.startMyDesign}
          </Button>
        </div>
        <div className="relative aspect-4/5 overflow-hidden">
          <Image
            src={`${IMG}/custom-jewelry-story.webp`}
            alt={t.story.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </Container>
    </Section>
  );
}


/** S6: the process, four numbered steps. */
export async function CjProcess() {
  const { customJewelry: t } = await getDictionary();
  return (
    <Section tone="cream" id="process" aria-labelledby="process-title" className="scroll-mt-20">
      <Container>
        <SectionIntro
          id="process-title"
          eyebrow={t.process.eyebrow}
          title={t.process.title}
          intro={t.process.intro}
        />
        <ol className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {t.process.steps.map((step, i) => (
            <li key={step.title} className="border-t border-brand pt-6">
              <p className="font-display text-h2 text-brand" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </p>
              <Heading level={3} size="h4" className="mt-4">
                {step.title}
              </Heading>
              <p className="mt-3 text-small text-ink-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

/** S7: why us, comparison of a traditional store against Lalo Stylings. */
export async function CjWhyUs() {
  const { customJewelry: t } = await getDictionary();
  return (
    <Section tone="brand" id="why-us" aria-labelledby="why-title" className="scroll-mt-20">
      <Container>
        <SectionIntro
          id="why-title"
          eyebrow={t.whyUs.eyebrow}
          title={t.whyUs.title}
          intro={t.whyUs.intro}
        />
        <div className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">
          <div className="border border-taupe p-8">
            <p className="text-eyebrow font-medium uppercase tracking-eyebrow text-taupe">{t.whyUs.storeTitle}</p>
            <ul className="mt-6 space-y-3">
              {t.whyUs.store.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="bg-cream p-8 text-ink">
            <p className="font-display text-h4 uppercase tracking-heading text-brand">Lalo Stylings</p>
            <ul className="mt-6 space-y-3">
              {t.whyUs.us.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/** Photos of the three client stories, in the dictionary's order. */
const storyImages = [1, 2, 3].map((n) => `${IMG}/custom-jewelry-story-${n}.webp`);


/** S8: client stories, three cards with a 4:3 photo. */
export async function CjClientStories() {
  const { customJewelry: t } = await getDictionary();
  return (
    <Section aria-labelledby="stories-title">
      <Container>
        <SectionIntro
          id="stories-title"
          eyebrow={t.stories.eyebrow}
          title={t.stories.title}
          intro={t.stories.intro}
          align="left"
        />
        <ul className="mt-14 grid gap-10 md:grid-cols-3">
          {t.stories.items.map((story, i) => (
            <li key={story.title}>
              <div className="relative aspect-4/3 overflow-hidden">
                <Image src={storyImages[i]} alt={story.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              </div>
              <h3 className="mt-6 font-medium">{story.title}</h3>
              <p className="mt-3 text-small text-ink-muted">{story.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}


/** S9: our work, mosaic gallery (first photo tall). */
export async function CjGallery() {
  const { customJewelry: t } = await getDictionary();
  return (
    <Section tone="cream" id="gallery" aria-labelledby="gallery-title" className="scroll-mt-20">
      <Container>
        <SectionIntro
          id="gallery-title"
          eyebrow={t.gallery.eyebrow}
          title={t.gallery.title}
          intro={t.gallery.intro}
        />
        <ul className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3">
          {t.gallery.alts.map((alt, i) => (
            <li key={alt} className={i === 0 ? "row-span-2" : undefined}>
              <div className={i === 0 ? "relative h-full min-h-full overflow-hidden" : "relative aspect-6/5 overflow-hidden"}>
                <Image
                  src={`${IMG}/custom-jewelry-gallery-${i + 1}.webp`}
                  alt={alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className="object-cover"
                />
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}


/** S10: FAQ accordion. */
export async function CjFaq() {
  const { customJewelry: t } = await getDictionary();
  return (
    <Section id="faq" aria-labelledby="faq-title">
      <Container className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionIntro id="faq-title" eyebrow={t.faq.eyebrow} title={t.faq.title} align="left" />
        </div>
        <Accordion
          className="lg:col-span-8"
          items={t.faq.items.map((item, i) => ({ id: `cj-faq-${i}`, title: item.q, content: <p className="text-ink-muted">{item.a}</p> }))}
        />
      </Container>
    </Section>
  );
}

/** S11: final call to action. */
export async function CjFinalCta() {
  const { customJewelry: t } = await getDictionary();
  return (
    <Section tone="brand" id="consultation" aria-labelledby="final-cta-title" className="scroll-mt-20">
      <Container className="text-center">
        <Heading level={2} id="final-cta-title" className="mx-auto max-w-3xl">
          {t.finalCta.title}
        </Heading>
        <p className="mt-6">{t.finalCta.text}</p>
        <Button href="#consultation" className="mt-10">
          {t.finalCta.cta}
        </Button>
      </Container>
    </Section>
  );
}

/** S12: landing footer (studio address, phone and social links). */
export async function CjFooter() {
  const { customJewelry: t } = await getDictionary();
  const link = "py-1 text-small text-ink transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe";
  return (
    <footer className="bg-cream pt-16 pb-8">
      <Container>
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <Link href="/" className="inline-block">
              <Logo className="w-48" />
            </Link>
            <p className="mt-4 max-w-xs text-small text-ink-muted">{t.footer.tagline}</p>
          </div>
          <div>
            <p className="text-eyebrow font-medium uppercase tracking-eyebrow text-brand">{t.footer.studio}</p>
            <ul className="mt-4 flex flex-col">
              <li>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=610+S.+Broadway+Suite+320+Los+Angeles+CA+90014"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={link}
                >
                  610 S. Broadway Suite 320
                  <br />
                  Los Angeles, CA 90014
                </a>
              </li>
              <li>
                <a href={contact.phoneHref} className={link}>
                  {contact.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-eyebrow font-medium uppercase tracking-eyebrow text-brand">{t.footer.follow}</p>
            <ul className="mt-4 flex flex-col">
              <li>
                <a href={social.instagram} target="_blank" rel="noopener noreferrer" className={link}>
                  Instagram
                </a>
              </li>
              <li>
                <a href={social.tiktok} target="_blank" rel="noopener noreferrer" className={link}>
                  TikTok
                </a>
              </li>
              <li>
                <a href={social.facebook} target="_blank" rel="noopener noreferrer" className={link}>
                  Facebook
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-eyebrow font-medium uppercase tracking-eyebrow text-brand">{t.footer.explore}</p>
            <ul className="mt-4 flex flex-col">
              <li>
                <Link href="/collections" className={link}>
                  {t.footer.shop}
                </Link>
              </li>
              <li>
                <Link href="/gift-guides" className={link}>
                  {t.footer.giftGuides}
                </Link>
              </li>
              <li>
                <Link href="/about" className={link}>
                  {t.footer.about}
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-12 border-t border-line pt-6 text-small text-ink-muted">{t.footer.bottom}</p>
      </Container>
    </footer>
  );
}
