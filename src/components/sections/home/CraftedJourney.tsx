import Image from "next/image";
import { Button, Heading } from "@/components/ui";

/** Home S9: photo on the left (to the edge of the page), bordered text box on the right. Stacked on mobile. */
export function CraftedJourney() {
  return (
    <section aria-labelledby="crafted-journey-title" className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="relative aspect-2/3 lg:col-span-7 lg:aspect-square">
        <Image
          src="/images/home/home-crafted-journey.jpg"
          alt="A hand wearing Lalo Stylings rings with a blue sapphire"
          fill
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="px-gutter lg:col-span-5 lg:pr-gutter lg:pl-0">
        <div className="border border-brand p-8 md:p-14">
          <Heading level={2} size="h1" id="crafted-journey-title">
            A Crafted Journey
          </Heading>
          <p className="mt-6">
            When you stumble upon a new love story, it’s where the magic begins. As you listen to the enchanting
            details, from how they first met to the loving embraces, each precious moment becomes a part of their
            distinctive journey. We aim to craft a piece, their wedding ring, that is truly one-of-a-kind and irreplaceable.
            It should reflect their past and future, serving as a constant reminder of their eternal vow to love each
            other through thick and thin, in good times and bad.
          </p>
          <Button href="/about" className="mt-8">
            About Us
          </Button>
        </div>
      </div>
    </section>
  );
}
