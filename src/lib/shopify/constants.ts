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

/** Metafield (text, e.g. "6") with the ring size the piece is already made in and ships right away. */
export const READY_TO_SHIP_SIZE_METAFIELD = { namespace: "custom", key: "ready_to_ship_size" } as const;

/** Ring sizes offered on rings and bands, all at the same price. Not a Shopify variant: a cart line attribute. */
export const RING_SIZES = ["4", "4.5", "5", "5.5", "6", "6.5", "7"] as const;

/** Date metafields (type date, YYYY-MM-DD) of a gift guide collection: first and last active day. */
export const GUIDE_START_METAFIELD = { namespace: "custom", key: "guide_start" } as const;
export const GUIDE_END_METAFIELD = { namespace: "custom", key: "guide_end" } as const;

/** Collection metafields of the editorial layout: hero photo (file), featured photos (list of files) and featured product. */
export const EDITORIAL_HERO_METAFIELD = { namespace: "custom", key: "editorial_hero" } as const;
export const EDITORIAL_IMAGES_METAFIELD = { namespace: "custom", key: "editorial_images" } as const;
export const EDITORIAL_FEATURED_METAFIELD = { namespace: "custom", key: "editorial_featured" } as const;
