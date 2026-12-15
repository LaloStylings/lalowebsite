import { availableCollections, fineJewelryCollections, withFallback } from "@/lib/collections";
import { activeGiftGuides } from "@/lib/giftGuides";
import { getCollection, getProducts, type ProductSummary } from "@/lib/shopify";
import { collectionHandles, collectionHref, giftGuideHref } from "@/lib/site";
import type { MenuLink } from "./SideMenu";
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
 * Loads the active gift guides, the search picks and the "Fine Jewelry" Shopify menu (mega menu
 * and side menu accordion; an error only hides its collections), then renders the header. "Everyday" and "Engagement" show only while their collections have published products
 * (the same check as the footer and the home), and "Gift Guides" only with an active guide.
 */
export async function Header() {
  const [featured, available, guides, fineJewelry] = await Promise.all([
    searchFeatured(),
    availableCollections([collectionHandles.everyday, collectionHandles.bands]),
    activeGiftGuides(),
    fineJewelryCollections(),
  ]);
  return (
    <SiteHeader
      searchFeatured={featured}
      everyday={available.has(collectionHandles.everyday)}
      engagement={available.has(collectionHandles.bands)}
      guides={guides.map((guide): MenuLink => ({ href: giftGuideHref(guide.slug), label: guide.title, sparkle: true }))}
      fineJewelry={fineJewelry.map(({ title, handle, image }) => ({ label: title, href: collectionHref(handle), image: toImage(image) }))}
    />
  );
}
