import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { CollectionBrowser } from "@/components/shop/CollectionBrowser";
import { Button, Container, Heading } from "@/components/ui";
import { dictionaryFor, getDictionary, getLocale, href } from "@/i18n/dictionaries";
import { alternates } from "@/i18n/metadata";
import { withFallback } from "@/lib/collections";
import { giftsSeasonOpen, today } from "@/lib/season";
import { getAllProducts, type ProductSummary } from "@/lib/shopify";
import { GIFTS_BANNER_IMAGE } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { meta } = dictionaryFor(locale);
  return { title: meta.gifts.title, description: meta.gifts.description, alternates: alternates(locale, "/gifts") };
}

/** Seeded random generator (mulberry32): the same seed always gives the same sequence. */
function seeded(seed: string) {
  let state = [...seed].reduce((hash, char) => Math.imul(hash ^ char.charCodeAt(0), 2654435761), 1779033703) >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fisher-Yates shuffle with the day as seed: one order per day, the same for every visitor. */
function shuffleForDay<T>(items: T[], day: string): T[] {
  const random = seeded(day);
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Christmas Gifts (seasonal, see GIFTS_SEASON): a banner and every published product of the store
 * in a random order that changes once a day (the seed is the studio's date, cached by the hour,
 * and the product list is cached too, so the order is the same for every visit of the day).
 * Out of season the proxy redirects /gifts to /collections; the check here is a fallback.
 */
export default async function GiftsPage() {
  const [open, day, { gifts: t, common, listing }] = await Promise.all([giftsSeasonOpen(), today(), getDictionary()]);
  if (!open) redirect(await href("/collections"));
  const products: ProductSummary[] = shuffleForDay(await withFallback(() => getAllProducts("CREATED_AT", true), [], "gifts products"), day);

  return (
    <main id="main">
      <section
        aria-labelledby="gifts-title"
        data-tone="brand"
        className="relative flex aspect-4/5 items-center justify-center overflow-hidden bg-brand text-cream md:aspect-banner"
      >
        {GIFTS_BANNER_IMAGE ? (
          <>
            <Image src={GIFTS_BANNER_IMAGE} alt="" fill preload sizes="100vw" className="object-cover" />
            {/* System dark layer: keeps the cream title and line at AA over any photo */}
            <div aria-hidden="true" className="absolute inset-0 bg-ink/50" />
          </>
        ) : null}
        <Container className="relative text-center">
          <Heading level={1} id="gifts-title">
            {t.title}
          </Heading>
          <p className="mx-auto mt-4 max-w-xl text-body md:text-h4">{t.subtitle}</p>
        </Container>
      </section>

      <Container className="pt-12 pb-section md:pt-16">
        {products.length ? (
          <CollectionBrowser products={products} controls={false} />
        ) : (
          <div className="py-16 text-center">
            <p>{listing.comingSoon}</p>
            <Button href="/custom-jewelry" variant="secondary" className="mt-6">
              {common.designYourOwn}
            </Button>
          </div>
        )}
      </Container>
    </main>
  );
}
