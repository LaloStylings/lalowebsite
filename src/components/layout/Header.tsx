import { collectionName } from "@/i18n/collections";
import { getDictionary } from "@/i18n/dictionaries";
import { availableCollections, withFallback } from "@/lib/collections";
import { activeGiftGuides } from "@/lib/giftGuides";
import { getCollection, getProducts, type ProductSummary } from "@/lib/shopify";
import { collectionHandles, collectionHref, giftGuideHref, menuCollections } from "@/lib/site";
import type { MenuCollection, MenuLink } from "./SideMenu";
import { SiteHeader } from "./SiteHeader";

const toImage = (image: { url: string; altText: string | null } | null | undefined) =>
  image ? { url: image.url, altText: image.altText } : null;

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

/**
 * Brand collections of the side menu that have published products, each with its newest pieces
 * (thumbnail on hover, a large featured image and up to 6 pieces in its subpanel).
 */
async function sideMenuCollections(): Promise<MenuCollection[]> {
  const [available, { nav }] = await Promise.all([availableCollections(menuCollections.map((c) => c.handle)), getDictionary()]);
  const entries = await Promise.all(
    menuCollections
      .filter((c) => available.has(c.handle))
      .map(async ({ handle, label }) => {
        const collection = await withFallback(
          () => getCollection(handle, { first: 6, sortKey: "CREATED", reverse: true }),
          null,
          "side menu collection",
        );
        const products = collection?.products ?? [];
        if (!products.length) return null;
        return {
          handle,
          label: collectionName(handle, label, nav),
          href: collectionHref(handle),
          image: toImage(collection?.image ?? products[0].featuredImage),
          thumb: toImage(products[0].featuredImage),
          products,
        } satisfies MenuCollection;
      }),
  );
  return entries.filter((entry) => entry !== null);
}

/**
 * Loads the side menu collections, the active gift guides and the search picks, then renders the
 * header. "Everyday" and "Engagement" show only while their collections have published products
 * (the same check as the footer and the home), and "Gift Guides" only with an active guide.
 */
export async function Header() {
  const [collections, featured, available, guides] = await Promise.all([
    sideMenuCollections(),
    searchFeatured(),
    availableCollections([collectionHandles.everyday, collectionHandles.bands]),
    activeGiftGuides(),
  ]);
  return (
    <SiteHeader
      collections={collections}
      searchFeatured={featured}
      everyday={available.has(collectionHandles.everyday)}
      engagement={available.has(collectionHandles.bands)}
      guides={guides.map((guide): MenuLink => ({ href: giftGuideHref(guide.slug), label: guide.title, sparkle: true }))}
    />
  );
}
