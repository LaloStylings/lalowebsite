import Image from "next/image";
import { Button, Carousel, Heading } from "@/components/ui";

type HomeHeroProps = {
  /** Link for "SHOP BY COLLECTION"; the button is hidden when the Ristic collection is empty. */
  risticHref?: string;
};

/** Home S1: full-width hero carousel with two slides (autoplay every 5s). */
export function HomeHero({ risticHref }: HomeHeroProps) {
  return (
    <section aria-label="Featured">
      <Carousel label="Featured" autoplay={5000} controls="overlay" tone="light">
        <div className="relative aspect-2/3 md:aspect-hero">
          <Image
            src="/images/home/home-hero-1.jpg"
            alt="Handcrafted fine jewelry by Lalo Stylings"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-ink/40" />
          <div className="relative flex h-full items-center px-gutter">
            <div data-tone="brand" className="max-w-xl">
              <Heading level={1} size="display">
                One Story. One Jewel. Uniquely Yours.
              </Heading>
              <Button href="/custom-jewelry" variant="on-image" className="mt-8">
                Explore Now
              </Button>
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
          <div className="relative flex h-full items-end px-gutter pb-24 md:items-center md:pb-0">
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
                  SHOP BY COLLECTION
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </Carousel>
    </section>
  );
}
