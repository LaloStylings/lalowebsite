import Image from "next/image";
import { Button, Heading, Icon } from "@/components/ui";
import { getDictionary } from "@/i18n/dictionaries";
import { activeGiftGuide } from "@/lib/giftGuides";
import { giftGuideHref, giftGuides } from "@/lib/site";
import { BackgroundVideo } from "../shared/BackgroundVideo";
import { SnowLayer } from "./SnowLayer";

type HomeHeroProps = {
  /** "Shop New Arrivals" destination (the collection, or the full catalog while it is empty). */
  newArrivalsHref: string;
  /** Id of the first section after the hero, for the scroll indicator. */
  nextId: string;
};

/**
 * Home S1: full-screen hero (100svh) with a background video. Its first frame loads with
 * priority as the poster (the LCP) and stays as the background if the user prefers reduced motion.
 * Copy sits bottom left; the header floats transparent on top.
 * While the Christmas gift guide is active the copy changes: a shorter holiday title (h1 size),
 * a serif line under it, and a single button to the guide. Otherwise: the display title alone,
 * "Shop Latest Arrivals" and a "Design Your Own" text link beside it (under it on mobile).
 */
export async function HomeHero({ newArrivalsHref, nextId }: HomeHeroProps) {
  const [{ home, common }, christmas] = await Promise.all([getDictionary(), activeGiftGuide(giftGuides.christmas)]);
  const holiday = christmas !== null;
  const t = home.hero.holiday;
  return (
    <section data-tone="brand" aria-labelledby="hero-title" className="relative flex h-svh min-h-120 overflow-hidden bg-brand text-cream">
      <Image
        src="/video/home-hero-poster.webp"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      {/* Mobile cut first: with webm listed first, phones would never reach a media-matched mp4 */}
      <BackgroundVideo
        src={[
          { src: "/video/home-hero-mobile.mp4", type: "video/mp4", media: "(max-width: 767px)" },
          { src: "/video/home-hero.webm", type: "video/webm" },
          { src: "/video/home-hero.mp4", type: "video/mp4" },
        ]}
      />
      {/* Darker at the top (header), bottom and left (copy): text keeps AA contrast even over a white frame.
          Under 768px the middle stop is 34%: the minimum that keeps the title at 3:1 over the ring close-up (t≈8–9s) */}
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-ink/60 via-ink/30 max-md:via-ink/34 via-40% to-ink/90" />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-ink/40 to-transparent" />
      {/* Seasonal snowfall: over the video, under the copy (see SNOW_SEASON) */}
      <SnowLayer />

      <div className="relative mx-auto flex w-full max-w-content flex-col justify-end px-gutter pb-24 md:pb-28">
        {/* In season the wider box keeps the Spanish title on one line on desktop */}
        <div className={holiday ? "max-w-4xl" : "max-w-2xl"}>
          <Heading level={1} size={holiday ? "h1" : "display"} id="hero-title">
            {holiday ? t.title : home.hero.title}
          </Heading>
          {holiday ? <p className="mt-4 max-w-136 font-serif text-h4">{t.line}</p> : null}
          {/* One action in season; otherwise the main button plus a quieter text link */}
          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-8">
            <Button href={christmas ? giftGuideHref(christmas.slug) : newArrivalsHref} variant="inverse" className="w-full sm:w-auto">
              {holiday ? t.cta : common.shopNewArrivals}
            </Button>
            {holiday ? null : (
              // On mobile the link drops its control height: 12px gap + 4px padding = 16px under the button
              <Button href="/custom-jewelry" variant="link" className="max-sm:h-auto max-sm:py-1">
                {common.designYourOwn}
                <Icon name="arrow-right" className="size-4" />
              </Button>
            )}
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
