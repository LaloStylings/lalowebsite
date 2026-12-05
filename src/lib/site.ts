/**
 * Site-wide content and navigation, shared by the header, footer and pages.
 * Collection handles are the Shopify handles; any link to a collection without
 * published products is hidden automatically (see getCollectionsWithProducts).
 */

export const contact = {
  phoneDisplay: "(213) 431-3250",
  phoneHref: "tel:+12134313250",
  phoneE164: "+1-213-431-3250",
  email: "hello@lalostylings.com",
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
  /** Still a collection page and part of Fine Jewelry, but out of the menu, footer and home tiles. */
  traditional: "traditional",
  /** Automatic collection of the products tagged "Everyday" (see EVERYDAY_TAG). */
  everyday: "everyday",
  ristic: "ristic",
  heartsCrossing: "hearts-crossing",
} as const;

export const allCollectionHandles = Object.values(collectionHandles).filter((handle) => handle !== "search-featured");

export const collectionHref = (handle: string) => `/collections/${handle}`;

/** Shopify tag that puts a product in the Everyday collection. */
export const EVERYDAY_TAG = "Everyday";

/**
 * Brand collections of the side menu ("Collections" block), in this order. The label is the
 * English name; the menu shows collectionName() (src/i18n/collections.ts). A collection without
 * published products is not shown.
 */
export const menuCollections = [
  { handle: collectionHandles.ristic, label: "Ristic" },
  { handle: collectionHandles.heartsCrossing, label: "Hearts Crossing" },
] as const;

/**
 * Gift guides, one per season, managed from Shopify: every collection whose handle starts with
 * `handlePrefix` is a guide (an automatic collection of the products tagged `Gift Guide: <Name>`,
 * e.g. "Gift Guide: Christmas"). Its page is /gift-guides/<handle without the prefix>, and it is
 * active between the custom.guide_start and custom.guide_end metafields (inclusive, studio time)
 * while it has published products. See src/lib/giftGuides.ts.
 */
export const giftGuides = {
  handlePrefix: "gift-guide-",
  tagPrefix: "Gift Guide:",
  /** Slug of the Christmas guide: while it is active the home hero shows the holiday copy. */
  christmas: "christmas",
} as const;

export const giftGuideHref = (slug: string) => `/gift-guides/${slug}`;

export const consultationHref = "/custom-jewelry#consultation";

/** Public site URL, for absolute links (share links, metadata, sitemap). */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://lalostylings.com").replace(/\/+$/, "");

export const GTM_ID = "GTM-MZ3SPHP7";

/** Discount code of the welcome pop-up (Shopify discount code with the same name). */
export const WELCOME_CODE = "WELCOME10";

/** Dates (inclusive, visitor's local time) when the home hero shows the light snowfall. */
export const SNOW_SEASON = { start: "2026-12-01", end: "2027-01-06" } as const;

/** Time zone of the studio: store dates (seasons) and opening hours follow Los Angeles time. */
export const STORE_TIME_ZONE = "America/Los_Angeles";

/** Today in the studio's time zone, as YYYY-MM-DD. */
export const storeDate = (now = new Date()) => now.toLocaleDateString("en-CA", { timeZone: STORE_TIME_ZONE });

/** Phone and studio hours (24h, studio time zone). The days are written in the dictionaries. */
export const STUDIO_HOURS = { opens: "09:00", closes: "18:00", timeZone: STORE_TIME_ZONE } as const;
