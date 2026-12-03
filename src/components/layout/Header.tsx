import { getDictionary } from "@/i18n/dictionaries";
import { availableCollections, withFallback } from "@/lib/collections";
import { getCollection, getLatestProduct, getProducts, type ProductSummary } from "@/lib/shopify";
import {
  allCollectionHandles,
  availableLinks,
  collectionHandles,
  collectionHref,
  navLinks,
  primaryNav,
  shopByStyle,
  shopCollections,
} from "@/lib/site";
import type { FeaturedProduct } from "./MegaMenu";
import { SiteHeader } from "./SiteHeader";

/**
 * Pieces shown in the search panel before typing: the "search-featured" collection
 * (4 to 6 pieces), or the newest New Arrivals when it does not exist or is empty
 * (and, if that is empty too, the newest pieces of the store).
 */
async function searchFeatured(): Promise<ProductSummary[]> {
  const featured = await withFallback(() => getCollection(collectionHandles.searchFeatured, { first: 6 }), null, "search featured");
  if (featured?.products.length) return featured.products;
  const newest = await withFallback(
    () => getCollection(collectionHandles.newArrivals, { first: 6, sortKey: "CREATED", reverse: true }),
    null,
    "search featured fallback",
  );
  if (newest?.products.length) return newest.products;
  // Last resort: the newest products of the whole store.
  return withFallback(() => getProducts({ first: 6 }), [], "search featured newest");
}

/** Loads the menu data (collections with products, latest new arrival, search picks) and renders the header. */
export async function Header() {
  const [dict, available, featuredProducts] = await Promise.all([getDictionary(), availableCollections(allCollectionHandles), searchFeatured()]);

  let featured: FeaturedProduct | null = null;
  if (available.has(collectionHandles.newArrivals)) {
    const latest = await withFallback(() => getLatestProduct(collectionHandles.newArrivals), null, "mega menu product");
    if (latest) featured = { title: latest.title, href: collectionHref(collectionHandles.newArrivals), image: latest.featuredImage };
  }

  return (
    <SiteHeader
      shopByStyle={navLinks(availableLinks(shopByStyle, available), dict.nav)}
      collections={navLinks(availableLinks(shopCollections, available), dict.nav)}
      primary={navLinks(primaryNav, dict.nav)}
      featured={featured}
      searchFeatured={featuredProducts}
    />
  );
}
