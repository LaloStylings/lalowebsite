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
  traditional: "traditional",
  ristic: "ristic",
  heartsCrossing: "hearts-crossing",
} as const;

export const allCollectionHandles = Object.values(collectionHandles).filter((handle) => handle !== "search-featured");

export const collectionHref = (handle: string) => `/collections/${handle}`;

/**
 * Collections in the side menu, in this order. The label is the English name; the menu shows
 * collectionName() (src/i18n/collections.ts), so the translated ones match the rest of the site.
 * A collection without published products is not shown.
 */
export const menuCollections = [
  { handle: collectionHandles.newArrivals, label: "Latest Arrivals" },
  { handle: collectionHandles.statementRings, label: "Statement Rings" },
  { handle: collectionHandles.bands, label: "Wedding Bands" },
  { handle: collectionHandles.traditional, label: "Traditional" },
  { handle: collectionHandles.ristic, label: "Ristic" },
  { handle: collectionHandles.heartsCrossing, label: "Hearts Crossing" },
] as const;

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

/** Last day (inclusive, studio time) of the Christmas Gifts page and its menu link. */
export const GIFTS_SEASON = { end: "2026-12-25" } as const;

export const isGiftsSeason = (now = new Date()) => storeDate(now) <= GIFTS_SEASON.end;

/** Banner photo of /gifts (path under /public). While null the banner is plain brand green. */
export const GIFTS_BANNER_IMAGE: string | null = null;

/** Phone and studio hours (24h, studio time zone). The days are written in the dictionaries. */
export const STUDIO_HOURS = { opens: "09:00", closes: "18:00", timeZone: STORE_TIME_ZONE } as const;
