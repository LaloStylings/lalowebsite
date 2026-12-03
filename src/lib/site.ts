/**
 * Site-wide content and navigation, shared by the header, footer and pages.
 * Collection handles are the Shopify handles; items whose collection has no
 * published products are hidden automatically (see getCollectionsWithProducts).
 */

export const contact = {
  phoneDisplay: "(213) 431-3250",
  phoneHref: "tel:+12134313250",
  email: "support@lalostylings.com",
} as const;

export const social = {
  instagram: "https://www.instagram.com/lalostylings/",
  tiktok: "https://www.tiktok.com/@lalostylings",
  facebook: "https://www.facebook.com/people/Lalo-Stylings/61556900092660/",
} as const;

/** Shopify collection handles used across the site (mapped from the WordPress categories and brands). */
export const collectionHandles = {
  newArrivals: "new-arrivals",
  statementRings: "statement-rings",
  traditional: "traditional",
  bands: "bands",
  engagementRings: "engagement-rings",
  ristic: "ristic",
  heartsCrossing: "hearts-crossing",
} as const;

export type NavLink = {
  label: string;
  href: string;
  /** Shopify collection this item depends on; hidden if the collection is empty. */
  collection?: string;
  external?: boolean;
  children?: NavLink[];
};

export const collectionHref = (handle: string) => `/collections/${handle}`;

/** Main menu, same items and order as the current site. */
export const mainNav: NavLink[] = [
  { label: "New Arrivals", href: collectionHref(collectionHandles.newArrivals), collection: collectionHandles.newArrivals },
  {
    label: "Collections",
    href: "/collections",
    children: [
      { label: "Hearts Crossing", href: collectionHref(collectionHandles.heartsCrossing), collection: collectionHandles.heartsCrossing },
      { label: "Ristic", href: collectionHref(collectionHandles.ristic), collection: collectionHandles.ristic },
    ],
  },
  { label: "Statement Rings", href: collectionHref(collectionHandles.statementRings), collection: collectionHandles.statementRings },
  { label: "Custom Jewelry", href: "/custom-jewelry" },
  { label: "Traditional", href: collectionHref(collectionHandles.traditional), collection: collectionHandles.traditional },
  { label: "Bands", href: collectionHref(collectionHandles.bands), collection: collectionHandles.bands },
];

/** Every collection handle referenced by the menu, for a single availability lookup. */
export const navCollectionHandles = mainNav.flatMap((item) =>
  [item, ...(item.children ?? [])].flatMap((i) => (i.collection ? [i.collection] : [])),
);

/** Removes items whose collection is empty, and parents left without children. */
export function filterNav(items: NavLink[], available: Set<string>): NavLink[] {
  return items.flatMap((item) => {
    if (item.collection && !available.has(item.collection)) return [];
    if (item.children) {
      const children = filterNav(item.children, available);
      return children.length ? [{ ...item, children }] : [];
    }
    return [item];
  });
}

/** Public site URL, for absolute links (share buttons, metadata). */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://lalostylings.com").replace(/\/+$/, "");
