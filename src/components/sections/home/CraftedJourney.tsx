import Image from "next/image";
import { Button, Heading } from "@/components/ui";
import { getDictionary } from "@/i18n/dictionaries";


/** Home S9: photo on the left (to the edge of the page), bordered text box on the right. Stacked on mobile. */
export async function CraftedJourney() {
  const { home } = await getDictionary();
  const t = home.crafted;
  return (
    <section aria-labelledby="crafted-journey-title" className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="relative aspect-2/3 lg:col-span-7 lg:aspect-square">
        <Image
          src="/images/home/home-crafted-journey.jpg"
          alt={t.imageAlt}
          fill
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="px-gutter lg:col-span-5 lg:pr-gutter lg:pl-0">
        <div className="border border-brand p-8 md:p-14">
          <Heading level={2} size="h1" id="crafted-journey-title">
            {t.title}
          </Heading>
          <p className="mt-6">
            {t.text}
          </p>
          <Button href="/about" className="mt-8">
            {t.cta}
          </Button>
        </div>
      </div>
    </section>
  );
}
