import { CategoryTiles, type CategoryTile } from "@/components/sections/home/CategoryTiles";
import { CollectionStories, type CollectionStory } from "@/components/sections/home/CollectionStories";
import { CraftedJourney } from "@/components/sections/home/CraftedJourney";
import { CustomCta } from "@/components/sections/home/CustomCta";
import { Experience } from "@/components/sections/home/Experience";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { TitleWithRules } from "@/components/sections/shared/TitleWithRules";
import { ProductCarousel } from "@/components/shop/ProductCarousel";
import { availableCollections, withFallback } from "@/lib/collections";
import { getCollection } from "@/lib/shopify";
import { collectionHandles as h, collectionHref } from "@/lib/site";

const tiles: (CategoryTile & { collection: string })[] = [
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
  {
    title: "Engagement Rings",
    href: collectionHref(h.engagementRings),
    collection: h.engagementRings,
    image: "/images/home/home-tile-engagement-rings.jpg",
    alt: "Asscher-cut diamond engagement ring with a halo, on ivory fabric",
  },
];

export default async function HomePage() {
  const available = await availableCollections(Object.values(h));
  const newArrivals = available.has(h.newArrivals)
    ? await withFallback(async () => (await getCollection(h.newArrivals, { first: 10 }))?.products ?? [], [], "home new arrivals")
    : [];
  const visibleTiles = tiles.filter((tile) => available.has(tile.collection));
  const stories: CollectionStory["key"][] = (["ristic", "hearts-crossing"] as const).filter((key) =>
    available.has(key === "ristic" ? h.ristic : h.heartsCrossing),
  );

  return (
    <main id="main">
      {/* S1 */}
      <HomeHero risticHref={available.has(h.ristic) ? collectionHref(h.ristic) : undefined} />

      {/* S2 + S3 */}
      {newArrivals.length > 0 ? (
        <section aria-labelledby="new-arrivals-title">
          <TitleWithRules id="new-arrivals-title" title="NEW ARRIVALS" />
          <ProductCarousel label="New arrivals" products={newArrivals} />
        </section>
      ) : null}

      {/* S4 + S5 */}
      {visibleTiles.length > 0 ? (
        <>
          <TitleWithRules id="stories-title" title="TURNING STORIES INTO TIMELESS SYMBOLS" />
          <CategoryTiles tiles={visibleTiles} labelledBy="stories-title" />
        </>
      ) : null}

      {/* S6 + S7 */}
      {stories.length > 0 ? (
        <>
          <TitleWithRules id="discover-title" title="DISCOVER OUR WORLD" />
          <CollectionStories show={stories} labelledBy="discover-title" />
        </>
      ) : null}

      {/* S8 */}
      <Experience />

      {/* S9 */}
      <CraftedJourney />

      {/* S10 */}
      <CustomCta />
    </main>
  );
}
