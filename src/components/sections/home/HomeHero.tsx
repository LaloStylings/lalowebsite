import Image from "next/image";
import { Button, Eyebrow, Heading, Icon } from "@/components/ui";
import { getDictionary } from "@/i18n/dictionaries";
import { giftsSeasonOpen } from "@/lib/season";
import { BackgroundVideo } from "../shared/BackgroundVideo";
import { SnowLayer } from "./SnowLayer";

type HomeHeroProps = {
  /** "Shop New Arrivals" destination (the collection, or the full catalog while it is empty). */
  newArrivalsHref: string;
  /** Id of the first section after the hero, for the scroll indicator. */
  nextId: string;
};

/**
 * Home S1: full-screen hero (100svh) with a background video. The CAD photo loads with
 * priority as the poster and stays as the background if the user prefers reduced motion.
 * Copy sits bottom left; the header floats transparent on top.
 * During the Christmas season (GIFTS_SEASON) the copy changes: an eyebrow, a holiday title and
 * line, and the main button goes to /gifts. Out of season: the title alone and "Shop Latest Arrivals".
 */
export async function HomeHero({ newArrivalsHref, nextId }: HomeHeroProps) {
  const [{ home, common }, holiday] = await Promise.all([getDictionary(), giftsSeasonOpen()]);
  const t = home.hero.holiday;
  return (
    <section data-tone="brand" aria-labelledby="hero-title" className="relative flex h-svh min-h-120 overflow-hidden bg-brand text-cream">
      <Image
        src="/images/home/home-hero-1.jpg"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <BackgroundVideo src="/video/custom-jewelry-hero.mp4" />
      {/* Darker at the top (header), bottom and left (copy): text keeps AA contrast even over a white frame */}
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-ink/60 via-ink/30 via-40% to-ink/90" />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-ink/40 to-transparent" />
      {/* Seasonal snowfall: over the video, under the copy (see SNOW_SEASON) */}
      <SnowLayer />

      <div className="relative mx-auto flex w-full max-w-content flex-col justify-end px-gutter pb-24 md:pb-28">
        <div className="max-w-2xl">
          {holiday ? <Eyebrow className="mb-4 text-cream!">{t.eyebrow}</Eyebrow> : null}
          <Heading level={1} size="display" id="hero-title">
            {holiday ? t.title : home.hero.title}
          </Heading>
          {holiday ? <p className="mt-5 max-w-xl text-body md:text-h4">{t.subtitle}</p> : null}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Button href={holiday ? "/gifts" : newArrivalsHref} variant="inverse" className="w-full sm:w-auto">
              {holiday ? t.cta : common.shopNewArrivals}
            </Button>
            <Button href="/custom-jewelry" variant="inverse" className="w-full sm:w-auto">
              {common.designYourOwn}
            </Button>
          </div>
        </div>
      </div>

      <a
        href={`#${nextId}`}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-eyebrow uppercase tracking-eyebrow text-cream transition-colors hover:text-taupe focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-taupe md:flex"
      >
        {home.hero.scroll}
        <Icon name="chevron-down" className="size-4 motion-safe:animate-bounce" />
      </a>
    </section>
  );
}
