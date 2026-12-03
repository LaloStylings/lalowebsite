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
  /** Picks shown in the search panel before typing (falls back to the newest New Arrivals). */
  searchFeatured: "search-featured",
  newArrivals: "new-arrivals",
  statementRings: "statement-rings",
  bands: "bands",
  traditional: "traditional",
  ristic: "ristic",
  heartsCrossing: "hearts-crossing",
} as const;

export const allCollectionHandles = Object.values(collectionHandles).filter((handle) => handle !== "search-featured");

export const collectionHref = (handle: string) => `/collections/${handle}`;

export type NavLink = { label: string; href: string; collection?: string };

/** Menu entry: `key` names its label in the dictionary ("nav"); collection names are not translated. */
export type NavItem = { key?: NavKey; label?: string; href: string; collection?: string };
export type NavKey = "newArrivals" | "statementRings" | "weddingBands" | "traditional" | "customJewelry" | "about" | "contact";

/** "Shop" mega menu, column "Shop by Style". */
export const shopByStyle: NavItem[] = [
  { key: "newArrivals", href: collectionHref(collectionHandles.newArrivals), collection: collectionHandles.newArrivals },
  { key: "statementRings", href: collectionHref(collectionHandles.statementRings), collection: collectionHandles.statementRings },
  { key: "weddingBands", href: collectionHref(collectionHandles.bands), collection: collectionHandles.bands },
  { key: "traditional", href: collectionHref(collectionHandles.traditional), collection: collectionHandles.traditional },
];

/** "Shop" mega menu, column "Collections" (collection names stay as they are in every language). */
export const shopCollections: NavItem[] = [
  { label: "Ristic", href: collectionHref(collectionHandles.ristic), collection: collectionHandles.ristic },
  { label: "Hearts Crossing", href: collectionHref(collectionHandles.heartsCrossing), collection: collectionHandles.heartsCrossing },
];

/** Top-level links next to "Shop". */
export const primaryNav: NavItem[] = [
  { key: "customJewelry", href: "/custom-jewelry" },
  { key: "about", href: "/about" },
];

/** Resolves menu entries to labeled links in the page language. */
export function navLinks(items: NavItem[], labels: Record<NavKey, string>): NavLink[] {
  return items.map(({ key, label, ...rest }) => ({ ...rest, label: key ? labels[key] : (label ?? "") }));
}

export const consultationHref = "/custom-jewelry#consultation";

/** Keeps only links whose collection has published products. */
export function availableLinks<T extends { collection?: string }>(links: T[], available: Set<string>): T[] {
  return links.filter((link) => !link.collection || available.has(link.collection));
}

/** Public site URL, for absolute links (share links, metadata, sitemap). */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://lalostylings.com").replace(/\/+$/, "");

export const GTM_ID = "GTM-MZ3SPHP7";
