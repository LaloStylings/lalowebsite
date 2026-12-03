import type { Metadata } from "next";
import { CategoryTiles, type CategoryTile } from "@/components/sections/home/CategoryTiles";
import { CollectionStories, type CollectionStoryKey } from "@/components/sections/home/CollectionStories";
import { CraftedJourney } from "@/components/sections/home/CraftedJourney";
import { CustomCta } from "@/components/sections/home/CustomCta";
import { Experience } from "@/components/sections/home/Experience";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { TitleWithRules } from "@/components/sections/shared/TitleWithRules";
import { ProductCarousel } from "@/components/shop/ProductCarousel";
import { availableCollections, withFallback } from "@/lib/collections";
import { productAlt } from "@/lib/alt";
import { getCollection } from "@/lib/shopify";
import { allCollectionHandles, collectionHandles as h, collectionHref } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Lalo Stylings | Fine Jewelry Handcrafted in Los Angeles" },
  description:
    "Engagement rings, wedding bands and one-of-a-kind fine jewelry, handcrafted by master jewelers in Los Angeles. Shop new arrivals or design your own piece.",
  alternates: { canonical: "/" },
};

/** Tiles of the original "Turning Stories" grid, with their own photos. */
const primaryTiles: (CategoryTile & { collection: string })[] = [
  {
    title: "Wedding Bands",
    href: collectionHref(h.bands),
    collection: h.bands,
    image: "/images/home/home-tile-wedding-bands.jpg",
    alt: "Stacked diamond wedding bands on a white rose",
  },
  {
    title: "Statement Rings",
    href: collectionHref(h.statementRings),
    collection: h.statementRings,
    image: "/images/home/home-tile-statement-rings.jpg",
    alt: "Hands wearing several statement rings with colored gemstones",
  },
];

/** Collections that fill the grid up to three tiles, in this order. */
const fillers = [
  { title: "New Arrivals", collection: h.newArrivals },
  { title: "Traditional", collection: h.traditional },
  { title: "Ristic", collection: h.ristic },
];

const FALLBACK_TILE_IMAGE = "/images/home/home-tile-engagement-rings.jpg";

async function buildTiles(available: Set<string>): Promise<CategoryTile[]> {
  const tiles: CategoryTile[] = primaryTiles.filter((tile) => available.has(tile.collection));
  for (const filler of fillers) {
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
        ? collection?.image?.altText || (product ? productAlt(product.featuredImage, product) : `${filler.title} collection by Lalo Stylings`)
        : "Asscher-cut diamond ring with a halo, on ivory fabric",
    });
  }
  return tiles;
}

export default async function HomePage() {
  const available = await availableCollections(allCollectionHandles);
  const hasNewArrivals = available.has(h.newArrivals);

  const [newArrivals, tiles] = await Promise.all([
    hasNewArrivals
      ? withFallback(async () => (await getCollection(h.newArrivals, { first: 10, sortKey: "CREATED", reverse: true }))?.products ?? [], [], "home new arrivals")
      : Promise.resolve([]),
    buildTiles(available),
  ]);

  const stories = (["ristic", "hearts-crossing"] as CollectionStoryKey[])
    .filter((id) => available.has(id === "ristic" ? h.ristic : h.heartsCrossing))
    .map((id) => ({ id, href: collectionHref(id === "ristic" ? h.ristic : h.heartsCrossing) }));

  return (
    <main id="main">
      <HomeHero
        newArrivalsHref={hasNewArrivals ? collectionHref(h.newArrivals) : "/collections"}
        risticHref={available.has(h.ristic) ? collectionHref(h.ristic) : undefined}
      />

      {newArrivals.length > 0 ? (
        <section aria-labelledby="new-arrivals-title" className="pb-section">
          <TitleWithRules id="new-arrivals-title" title="New Arrivals" />
          <ProductCarousel label="New arrivals" products={newArrivals} />
        </section>
      ) : null}

      {tiles.length > 0 ? (
        <>
          <TitleWithRules id="stories-title" title="Turning Stories into Timeless Symbols" />
          <CategoryTiles tiles={tiles} labelledBy="stories-title" />
        </>
      ) : null}

      {stories.length > 0 ? (
        <div className="pb-section">
          <TitleWithRules id="discover-title" title="Discover Our World" />
          <CollectionStories show={stories} labelledBy="discover-title" />
        </div>
      ) : null}

      <Experience />
      <CraftedJourney />
      <CustomCta />
    </main>
  );
}
