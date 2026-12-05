import "server-only";

/** Storefront API version. Shopify releases quarterly; update deliberately and re-test. */
export const SHOPIFY_API_VERSION = "2026-10";

/** Cache tags for on-demand revalidation (revalidateTag / updateTag). */
export const TAGS = {
  products: "products",
  collections: "collections",
  markets: "markets",
  policies: "policies",
  product: (handle: string) => `product:${handle}`,
} as const;

/** Metafield holding the stone details shown on the product page. */
export const STONE_DETAILS_METAFIELD = { namespace: "custom", key: "stone_details" } as const;

/** Date metafields (type date, YYYY-MM-DD) of a gift guide collection: first and last active day. */
export const GUIDE_START_METAFIELD = { namespace: "custom", key: "guide_start" } as const;
export const GUIDE_END_METAFIELD = { namespace: "custom", key: "guide_end" } as const;
