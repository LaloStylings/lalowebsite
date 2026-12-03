import Image from "next/image";
import { Accordion, Button, Container, Eyebrow, Heading, Section } from "@/components/ui";
import { Logo } from "@/components/layout/Logo";
import { contact, social } from "@/lib/site";
import { BackgroundVideo } from "../shared/BackgroundVideo";

const IMG = "/images/custom-jewelry";

/** S2: full-screen hero with background video. */
export function CjHero() {
  return (
    <section id="top" data-tone="brand" className="relative flex min-h-svh items-center overflow-hidden bg-brand text-cream">
      <BackgroundVideo src="/video/custom-jewelry-hero.mp4" poster={`${IMG}/custom-jewelry-hero-poster.jpg`} />
      <div aria-hidden="true" className="absolute inset-0 bg-ink/50" />
      <Container className="relative flex flex-col items-center pt-32 pb-16 text-center">
        <Eyebrow>Since 1995 · Free Consultation</Eyebrow>
        <Heading level={1} size="display" className="mt-6 max-w-4xl">
          CUSTOM FINE JEWELRY HANDCRAFTED IN LOS ANGELES
        </Heading>
        <p className="mt-8 max-w-2xl">
          Your vision is the beginning of a masterpiece. Guided by our master artisans, we’ll transform your idea, from
          a simple sketch to a timeless piece that is yours alone. Let’s create the one jewel that tells your story.
        </p>
        <Button href="#start" className="mt-10">
          Start My Design · Free Consultation
        </Button>
      </Container>
    </section>
  );
}

const trust = [
  { value: "31", label: "Years of craftsmanship" },
  { value: "GIA", label: "Certified diamonds" },
  { value: "2 to 4 weeks", label: "Average delivery [PENDIENTE CONFIRMAR CON LALO]" },
  { value: "Free Consultation", label: "" },
];

/** S3: trust bar, four figures. */
export function CjTrustBar() {
  return (
    <section aria-label="Why clients trust us" className="border-b border-line bg-white py-14">
      <Container>
        <ul className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {trust.map((item) => (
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

const creations = [
  {
    title: "Bespoke Jewelry Design",
    text: "Start from a blank page. We guide you through 3D modeling and stone selection until the design on screen is the one in your head.",
    image: `${IMG}/custom-jewelry-bespoke.webp`,
    alt: "A bespoke chain-link bracelet mixing polished gold and diamond-pavé links with a central round diamond, presented in a green velvet box",
  },
  {
    title: "Engagement & Wedding Rings",
    text: "The piece she’ll wear every day for the rest of her life. GIA-certified diamonds and ethically sourced gemstones, set by hand.",
    image: `${IMG}/custom-jewelry-engagement.webp`,
    alt: "A hand wearing a custom princess-cut diamond engagement ring with a pavé band and matching diamond wedding band",
  },
  {
    title: "Re-Create an Heirloom",
    text: "That ring in the drawer nobody wears. We reset the stones and transform old gold into something she’ll actually put on.",
    image: `${IMG}/custom-jewelry-re-create.webp`,
    alt: "A Lalo Stylings jeweler modeling a ring in 3D CAD software and sketching it by hand while re-creating a piece",
  },
  {
    title: "Bracelets & Fine Gifts",
    text: "Personalized bracelets and necklaces for the milestones that deserve more than a gift card.",
    image: `${IMG}/custom-jewelry-bracelets.webp`,
    alt: "A diamond tennis bracelet in gold worn on the wrist, catching the sunlight",
  },
];

/** S4: what we create, four cards with a 4:3 photo. */
export function CjWhatWeCreate() {
  return (
    <Section tone="cream" id="what-we-create" aria-labelledby="create-title" className="scroll-mt-20">
      <Container>
        <SectionIntro
          id="create-title"
          eyebrow="What We Create"
          title="WHAT CAN WE CREATE TOGETHER?"
          intro="Custom engagement rings, bespoke designs, fine gifts, and heirloom upgrades, all crafted by hand in our Los Angeles studio."
        />
        <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {creations.map((item) => (
            <li key={item.title} className="text-center">
              <div className="relative aspect-4/3 overflow-hidden">
                <Image src={item.image} alt={item.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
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
export function CjStory() {
  return (
    <Section id="story" aria-labelledby="story-title" className="scroll-mt-20">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionIntro id="story-title" eyebrow="Our Story" title="THREE DECADES AT THE BENCH" align="left" />
          <div className="mt-6 space-y-4 text-ink-muted">
            <p>
              Our founder didn’t start in a factory. He started in a small traditional workshop, learning an art that
              takes decades to master, and can’t be automated.
            </p>
            <p>
              Thirty-one years later, every piece that leaves our studio is still cast, set, and polished by hand.
              We’re not just jewelers. We’re artisans, storytellers, and keepers of a craft passed down through
              generations.
            </p>
            <p>When you choose Lalo Stylings, you’re not buying a beautiful object. You’re commissioning one.</p>
          </div>
          <Button href="#start" variant="secondary" className="mt-8">
            Start My Design
          </Button>
        </div>
        <div className="relative aspect-4/5 overflow-hidden">
          <Image
            src={`${IMG}/custom-jewelry-story.webp`}
            alt="Master jeweler wearing a loupe, handcrafting a custom gold ring at the bench in the Lalo Stylings Los Angeles workshop"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </Container>
    </Section>
  );
}

const steps = [
  { n: "01", title: "Share Your Vision", text: "A sketch, a photo, or just a feeling. Bring us what you have. Your first consultation is free, with no obligation to go further." },
  {
    n: "02",
    title: "Perfect the Design",
    text: "We turn your idea into a photorealistic 3D model and refine it together: the stone, the setting, the metal, as many times as you need. Nothing is crafted, and you’re not committed, until you approve it.",
  },
  { n: "03", title: "We Craft Your Piece", text: "Once you approve, your piece is cast, set, and polished by hand in our LA workshop, with updates as it comes to life." },
  {
    n: "04",
    title: "Your Masterpiece Arrives",
    text: "Delivered ready for the moment: packaged, insured, and cared for long after you take it home. Most pieces are ready within two to four weeks of approving the design. [PENDIENTE CONFIRMAR CON LALO]",
  },
];

/** S6: the process, four numbered steps. */
export function CjProcess() {
  return (
    <Section tone="cream" id="process" aria-labelledby="process-title" className="scroll-mt-20">
      <Container>
        <SectionIntro
          id="process-title"
          eyebrow="The Process"
          title="HOW IT WORKS"
          intro="Four steps. No surprises, no commitment until you approve the design."
        />
        <ol className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li key={step.n} className="border-t border-brand pt-6">
              <p className="font-display text-h2 text-brand" aria-hidden="true">
                {step.n}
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
export function CjWhyUs() {
  return (
    <Section tone="brand" id="why-us" aria-labelledby="why-title" className="scroll-mt-20">
      <Container>
        <SectionIntro
          id="why-title"
          eyebrow="Why We’re Different"
          title="WHY OUR RINGS AREN’T LIKE THE ONES IN THE MALL"
          intro="Most engagement rings pass through four hands before they reach you: designer, manufacturer, distributor, retailer. Each one adds a margin. We’re the workshop. You’re talking directly to the people cutting, setting, and polishing your ring."
        />
        <div className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">
          <div className="border border-taupe p-8">
            <p className="text-eyebrow font-medium uppercase tracking-eyebrow text-taupe">A TRADITIONAL JEWELRY STORE</p>
            <ul className="mt-6 space-y-3">
              {["Pick from what’s in the case", "Mass-produced, cast in batches", "Retail markup on every stone", "Salesperson, not a jeweler", "Identical to thousands of others"].map(
                (item) => (
                  <li key={item}>{item}</li>
                ),
              )}
            </ul>
          </div>
          <div className="bg-cream p-8 text-ink">
            <p className="font-display text-h4 uppercase tracking-heading text-brand">Lalo Stylings</p>
            <ul className="mt-6 space-y-3">
              {[
                "Designed around your idea from zero",
                "Hand-crafted, one at a time",
                "Direct from the workshop, no middlemen",
                "You speak with the master jeweler",
                "Yours alone. Literally one in the world",
              ].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}

const stories = [
  {
    title: "Alejandro & Andrea, a blue diamond that appeared only once",
    text: "Alejandro and Andrea didn't want a ring that existed anywhere else. Over several sessions we searched until we found it: a rare blue diamond, deep and luminous, the kind of stone that surfaces once and never again. Their wedding bands were built around it.",
    image: `${IMG}/custom-jewelry-story-1.webp`,
    alt: "A hand wearing a custom oval teal sapphire solitaire ring in a gold band",
  },
  {
    title: "Mariana & Diego, an emerald that crossed three generations",
    text: "Diego came to the studio with an art deco brooch that belonged to Mariana's grandmother. The original setting was beyond saving, but at its center sat a Colombian emerald with a green so alive it stopped us. We freed the stone and rebuilt around it: a modern, minimal setting that let the emerald carry the whole piece, and that looked like Mariana.",
    image: `${IMG}/custom-jewelry-story-2.webp`,
    alt: "A couple holding hands, the bride-to-be wearing a custom diamond halo engagement ring, in black and white",
  },
  {
    title: "Lucía & Tomás, beauty in the imperfect",
    text: "They didn't want the classic polished bands. They wanted something raw, organic, a piece that felt like it already had a history on day one. We worked in white gold but skipped the rhodium plating, leaving the metal's warm natural tone exposed, then scattered black diamonds across the surface with no pattern at all.",
    image: `${IMG}/custom-jewelry-story-3.webp`,
    alt: "A lakeside marriage proposal, a man on one knee presenting the engagement ring box",
  },
];

/** S8: client stories, three cards with a 4:3 photo. */
export function CjClientStories() {
  return (
    <Section aria-labelledby="stories-title">
      <Container>
        <SectionIntro
          id="stories-title"
          eyebrow="Client Stories"
          title="THE RINGS BEHIND THE STORIES"
          intro="Every piece we make starts with someone trying to say something they couldn’t put into words."
          align="left"
        />
        <ul className="mt-14 grid gap-10 md:grid-cols-3">
          {stories.map((story) => (
            <li key={story.title}>
              <div className="relative aspect-4/3 overflow-hidden">
                <Image src={story.image} alt={story.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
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

const gallery = [
  { n: 1, alt: "Handcrafted diamond engagement rings custom made in our Los Angeles studio, styled on white carnations" },
  { n: 2, alt: "Handcrafted white gold diamond engagement rings and wedding bands, custom made in our Los Angeles studio" },
  { n: 3, alt: "Handcrafted yellow gold ring with green gemstones, custom made in our Los Angeles studio" },
  { n: 4, alt: "Handcrafted toi et moi ring with a pear-cut diamond and emerald-cut green gemstone, custom made in our Los Angeles studio" },
  { n: 5, alt: "Handcrafted gold drop earrings with blue, green and pink gemstones, custom made in our Los Angeles studio" },
  { n: 6, alt: "Handcrafted gold sapphire rings and a textured diamond band, custom made in our Los Angeles studio" },
  { n: 7, alt: "Handcrafted gold necklace set with an array of multicolored gemstones, custom made in our Los Angeles studio" },
];

/** S9: our work, mosaic gallery (first photo tall). */
export function CjGallery() {
  return (
    <Section tone="cream" id="gallery" aria-labelledby="gallery-title" className="scroll-mt-20">
      <Container>
        <SectionIntro
          id="gallery-title"
          eyebrow="Our Work"
          title="CREATIONS THAT TELL A STORY"
          intro="We believe custom jewelry should be as unique as the person who wears it. Each handcrafted piece in this gallery is a testament to that belief, a story of love, celebration, or personal expression, brought to life through master craftsmanship in our Los Angeles studio. This is more than jewelry; it’s a legacy in the making."
        />
        <ul className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3">
          {gallery.map((item, i) => (
            <li key={item.n} className={i === 0 ? "row-span-2" : undefined}>
              <div className={i === 0 ? "relative h-full min-h-full overflow-hidden" : "relative aspect-6/5 overflow-hidden"}>
                <Image
                  src={`${IMG}/custom-jewelry-gallery-${item.n}.webp`}
                  alt={item.alt}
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

export const cjFaq = [
  {
    q: "How much does a custom ring cost?",
    a: "It depends entirely on the stone and the design, which is why we don't publish prices. It would be like quoting a suit without taking measurements. What we can tell you is this: because we're the workshop, you're not paying a retail markup. The same budget that buys a ring at a traditional jeweler buys a noticeably better stone here. Tell us your range and we'll show you exactly what's possible within it, no obligation.",
  },
  {
    q: "How long does it take?",
    a: "Most pieces are ready within two to four weeks from the moment you approve the design. [PENDIENTE CONFIRMAR CON LALO] If you have a date in mind, a proposal or an anniversary, tell us early and we'll work to that timeline.",
  },
  {
    q: "What if I don’t like the design?",
    a: "You never get to that point. Before anything is made, you see a photorealistic 3D model of your piece, and we adjust it as many times as needed: the stone, the setting, the metal, the proportions. Nothing is crafted, and you're not committed, until you approve that design.",
  },
  {
    q: "I don’t know anything about diamonds. Is that a problem?",
    a: "Not at all. Most of our clients arrive exactly the same way, and that's what the consultation is for. We'll walk you through cut, clarity and color in plain language, and more importantly, which of those things you actually see with the naked eye and which ones only raise the price. You'll make the decision knowing exactly what you're buying.",
  },
  {
    q: "Can you work with a stone or a ring I already have?",
    a: "Yes, and it's some of our favorite work. We can reuse stones from an inherited piece, melt down old gold, or build something entirely new around an element that already means something to you. Some of the pieces we're proudest of started out sitting in a drawer.",
  },
  {
    q: "Do I have to come to the studio?",
    a: "You don't. We can run the whole process over video and messages, and we ship insured across the United States. That said, if you're in Los Angeles, you're welcome to visit the workshop. Seeing where and how your piece is made changes the experience entirely.",
  },
];

/** S10: FAQ accordion. */
export function CjFaq() {
  return (
    <Section id="faq" aria-labelledby="faq-title">
      <Container className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionIntro id="faq-title" eyebrow="FAQ" title="BEFORE YOU ASK" align="left" />
        </div>
        <Accordion
          className="lg:col-span-8"
          items={cjFaq.map((item, i) => ({ id: `cj-faq-${i}`, title: item.q, content: <p className="text-ink-muted">{item.a}</p> }))}
        />
      </Container>
    </Section>
  );
}

/** S11: final call to action. */
export function CjFinalCta() {
  return (
    <Section tone="brand" id="consultation" aria-labelledby="final-cta-title" className="scroll-mt-20">
      <Container className="text-center">
        <Heading level={2} id="final-cta-title" className="mx-auto max-w-3xl">
          FROM OUR COLLECTIONS TO YOUR OWN CREATIONS.
        </Heading>
        <p className="mt-6">Discover exclusive designs or bring your vision to life with custom jewelry.</p>
        <Button href="#consultation" className="mt-10">
          Book a Free Consultation
        </Button>
      </Container>
    </Section>
  );
}

/** S12: landing footer (studio address, phone and social links). */
export function CjFooter() {
  const link = "py-1 text-small text-ink transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe";
  return (
    <footer className="bg-cream pt-16 pb-8">
      <Container>
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <a href="#top" className="inline-block">
              <Logo className="w-24" />
            </a>
            <p className="mt-4 max-w-xs text-small text-ink-muted">Handcrafted fine jewelry, made to order in Downtown Los Angeles.</p>
          </div>
          <div>
            <p className="text-eyebrow font-medium uppercase tracking-eyebrow text-brand">STUDIO</p>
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
            <p className="text-eyebrow font-medium uppercase tracking-eyebrow text-brand">FOLLOW</p>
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
        </div>
        <p className="mt-12 border-t border-line pt-6 text-small text-ink-muted">© 2026 Lalo Stylings · Privacy Policy · Designed by SCNDAL</p>
      </Container>
    </footer>
  );
}
