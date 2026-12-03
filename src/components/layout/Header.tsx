import { availableCollections, withFallback } from "@/lib/collections";
import { getLatestProduct } from "@/lib/shopify";
import { allCollectionHandles, availableLinks, collectionHandles, collectionHref, shopByStyle, shopCollections } from "@/lib/site";
import type { FeaturedProduct } from "./MegaMenu";
import { SiteHeader } from "./SiteHeader";

/** Loads the menu data (collections with products, latest new arrival) and renders the header. */
export async function Header() {
  const available = await availableCollections(allCollectionHandles);

  let featured: FeaturedProduct | null = null;
  if (available.has(collectionHandles.newArrivals)) {
    const latest = await withFallback(() => getLatestProduct(collectionHandles.newArrivals), null, "mega menu product");
    if (latest) featured = { title: latest.title, href: collectionHref(collectionHandles.newArrivals), image: latest.featuredImage };
  }

  return (
    <SiteHeader
      shopByStyle={availableLinks(shopByStyle, available)}
      collections={availableLinks(shopCollections, available)}
      featured={featured}
    />
  );
}
