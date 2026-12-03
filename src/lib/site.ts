/**
 * Site-wide content and navigation, shared by the header, footer and pages.
 * Collection handles are the Shopify handles; any link to a collection without
 * published products is hidden automatically (see getCollectionsWithProducts).
 */

export const contact = {
  phoneDisplay: "(213) 431-3250",
  phoneHref: "tel:+12134313250",
  phoneE164: "+1-213-431-3250",
  email: "support@lalostylings.com",
  address: {
    street: "610 S. Broadway, Suite 320",
    city: "Los Angeles",
    region: "CA",
    postalCode: "90014",
    country: "US",
  },
  mapsHref: "https://www.google.com/maps/search/?api=1&query=610+S.+Broadway+Suite+320+Los+Angeles+CA+90014",
} as const;

export const social = {
  instagram: "https://www.instagram.com/lalostylings/",
  tiktok: "https://www.tiktok.com/@lalostylings",
  facebook: "https://www.facebook.com/people/Lalo-Stylings/61556900092660/",
} as const;

/** Shopify collection handles used across the site. */
export const collectionHandles = {
  newArrivals: "new-arrivals",
  statementRings: "statement-rings",
  bands: "bands",
  traditional: "traditional",
  ristic: "ristic",
  heartsCrossing: "hearts-crossing",
} as const;

export const allCollectionHandles = Object.values(collectionHandles);

export const collectionHref = (handle: string) => `/collections/${handle}`;

export type NavLink = { label: string; href: string; collection?: string };

/** "Shop" mega menu, column "Shop by Style". */
export const shopByStyle: NavLink[] = [
  { label: "New Arrivals", href: collectionHref(collectionHandles.newArrivals), collection: collectionHandles.newArrivals },
  { label: "Statement Rings", href: collectionHref(collectionHandles.statementRings), collection: collectionHandles.statementRings },
  { label: "Wedding Bands", href: collectionHref(collectionHandles.bands), collection: collectionHandles.bands },
  { label: "Traditional", href: collectionHref(collectionHandles.traditional), collection: collectionHandles.traditional },
];

/** "Shop" mega menu, column "Collections". */
export const shopCollections: NavLink[] = [
  { label: "Ristic", href: collectionHref(collectionHandles.ristic), collection: collectionHandles.ristic },
  { label: "Hearts Crossing", href: collectionHref(collectionHandles.heartsCrossing), collection: collectionHandles.heartsCrossing },
];

/** Top-level links next to "Shop". */
export const primaryNav: NavLink[] = [
  { label: "Custom Jewelry", href: "/custom-jewelry" },
  { label: "About", href: "/about" },
];

export const consultationHref = "/custom-jewelry#consultation";

/** Keeps only links whose collection has published products. */
export function availableLinks(links: NavLink[], available: Set<string>): NavLink[] {
  return links.filter((link) => !link.collection || available.has(link.collection));
}

/** Public site URL, for absolute links (share links, metadata, sitemap). */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://lalostylings.com").replace(/\/+$/, "");

export const GTM_ID = "GTM-MZ3SPHP7";
