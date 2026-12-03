import type { Metadata } from "next";
import { CategoryTiles, type CategoryTile } from "@/components/sections/home/CategoryTiles";
import { CollectionStories, type CollectionStoryKey } from "@/components/sections/home/CollectionStories";
import { CraftedJourney } from "@/components/sections/home/CraftedJourney";
import { CustomCta } from "@/components/sections/home/CustomCta";
import { Experience } from "@/components/sections/home/Experience";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { dictionaryFor, getDictionary, getLocale } from "@/i18n/dictionaries";
import type { Dictionary } from "@/i18n/en";
import { fmt } from "@/i18n/format";
import { alternates } from "@/i18n/metadata";
import { TitleWithRules } from "@/components/sections/shared/TitleWithRules";
import { ProductCarousel } from "@/components/shop/ProductCarousel";
import { availableCollections, withFallback } from "@/lib/collections";
import { productAlt } from "@/lib/alt";
import { getCollection } from "@/lib/shopify";
import { allCollectionHandles, collectionHandles as h, collectionHref } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { meta } = dictionaryFor(locale);
  return { title: { absolute: meta.home.title }, description: meta.home.description, alternates: alternates(locale, "/") };
}

/** Tiles of the original "Turning Stories" grid, with their own photos. */
const primaryTiles = (t: Dictionary): (CategoryTile & { collection: string })[] => [
  {
    title: t.nav.weddingBands,
    href: collectionHref(h.bands),
    collection: h.bands,
    image: "/images/home/home-tile-wedding-bands.jpg",
    alt: t.home.tiles.weddingBandsAlt,
  },
  {
    title: t.nav.statementRings,
    href: collectionHref(h.statementRings),
    collection: h.statementRings,
    image: "/images/home/home-tile-statement-rings.jpg",
    alt: t.home.tiles.statementRingsAlt,
  },
];

/** Collections that fill the grid up to three tiles, in this order. */
const fillers = (t: Dictionary) => [
  { title: t.nav.newArrivals, collection: h.newArrivals },
  { title: t.nav.traditional, collection: h.traditional },
  { title: "Ristic", collection: h.ristic },
];

const FALLBACK_TILE_IMAGE = "/images/home/home-tile-engagement-rings.jpg";

async function buildTiles(available: Set<string>, t: Dictionary): Promise<CategoryTile[]> {
  const tiles: CategoryTile[] = primaryTiles(t).filter((tile) => available.has(tile.collection));
  for (const filler of fillers(t)) {
    if (tiles.length >= 3) break;
    if (!available.has(filler.collection)) continue;
    const collection = await withFallback(() => getCollection(filler.collection, { first: 1 }), null, "home tile");
    const product = collection?.products[0];
    const image = collection?.image ?? product?.featuredImage ?? null;
    tiles.push({
      title: filler.title,
      href: collectionHref(filler.collection),
      image: image?.url ?? FALLBACK_TILE_IMAGE,
      alt: image
        ? collection?.image?.altText ||
          (product ? productAlt(product.featuredImage, product, t.common) : fmt(t.home.tiles.collectionAlt, { title: filler.title }))
        : t.home.tiles.fallbackAlt,
    });
  }
  return tiles;
}

export default async function HomePage() {
  const dict = await getDictionary();
  const available = await availableCollections(allCollectionHandles);
  const hasNewArrivals = available.has(h.newArrivals);

  const [newArrivals, tiles] = await Promise.all([
    hasNewArrivals
      ? withFallback(async () => (await getCollection(h.newArrivals, { first: 10, sortKey: "CREATED", reverse: true }))?.products ?? [], [], "home new arrivals")
      : Promise.resolve([]),
    buildTiles(available, dict),
  ]);

  const stories = (["ristic", "hearts-crossing"] as CollectionStoryKey[])
    .filter((id) => available.has(id === "ristic" ? h.ristic : h.heartsCrossing))
    .map((id) => ({ id, href: collectionHref(id === "ristic" ? h.ristic : h.heartsCrossing) }));

  return (
    <main id="main">
      <HomeHero newArrivalsHref={hasNewArrivals ? collectionHref(h.newArrivals) : "/collections"} nextId="home-content" />
      <div id="home-content" className="scroll-mt-24" />

      {newArrivals.length > 0 ? (
        <section aria-labelledby="new-arrivals-title" className="pb-section">
          <ProductCarousel
            title={dict.nav.newArrivals}
            titleId="new-arrivals-title"
            products={newArrivals}
            viewAllHref={collectionHref(h.newArrivals)}
          />
        </section>
      ) : null}

      {tiles.length > 0 ? (
        <>
          <TitleWithRules id="stories-title" title={dict.home.storiesTitle} />
          <CategoryTiles tiles={tiles} labelledBy="stories-title" />
        </>
      ) : null}

      {stories.length > 0 ? (
        <div className="pb-section">
          <TitleWithRules id="discover-title" title={dict.home.discoverTitle} />
          <CollectionStories show={stories} labelledBy="discover-title" />
        </div>
      ) : null}

      <Experience />
      <CraftedJourney />
      <CustomCta />
    </main>
  );
}
