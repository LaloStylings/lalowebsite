import Image from "next/image";
import { Button, Carousel, Heading } from "@/components/ui";

type HomeHeroProps = {
  /** "Shop New Arrivals" destination (the collection, or the full catalog if it is empty). */
  newArrivalsHref: string;
  /** "SHOP BY COLLECTION" destination; the button is hidden when Ristic has no products. */
  risticHref?: string;
};

/** Home S1: full-width hero carousel, two slides, autoplay every 5s (off with reduced motion). */
export function HomeHero({ newArrivalsHref, risticHref }: HomeHeroProps) {
  return (
    <section aria-label="Featured">
      <Carousel label="Featured" autoplay={5000} controls="overlay" tone="light">
        <div data-tone="brand" className="relative aspect-2/3 text-cream md:aspect-hero">
          <Image
            src="/images/home/home-hero-1.jpg"
            alt="A Lalo Stylings jeweler designing a custom ring in 3D at the studio"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-brand/60" />
          <div className="relative mx-auto flex h-full max-w-content items-center px-gutter">
            <div className="max-w-xl">
              <Heading level={1} size="display">
                One Story. One Jewel. Uniquely Yours.
              </Heading>
              <div className="mt-10 flex flex-wrap gap-4">
                <Button href={newArrivalsHref}>Shop New Arrivals</Button>
                <Button href="/custom-jewelry" variant="secondary">
                  Design Your Own
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="relative aspect-2/3 md:aspect-hero">
          <Image
            src="/images/home/home-hero-2.jpg"
            alt="Ristic ring with colored gemstones resting on a fern"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-brand/20" />
          <div className="relative mx-auto flex h-full max-w-content items-end px-gutter pb-24 md:items-center md:pb-0">
            <div className="max-w-md bg-white p-8 md:p-12">
              <Heading level={2} size="h2">
                New Ristic Collection
              </Heading>
              <p className="mt-4">
                Each ring in this exquisite selection has been crafted with the love that binds and the paths that
                intersect to find a shared destiny.
              </p>
              {risticHref ? (
                <Button href={risticHref} className="mt-8">
                  Shop by Collection
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </Carousel>
    </section>
  );
}
