/** Cart line attribute key for the ring size (stored in English: it reaches Shopify orders as is). */
export const RING_SIZE_ATTRIBUTE = "Ring Size";
/** Cart line attribute added ("Yes") when the chosen size is ready to ship, so the order shows it. */
export const READY_TO_SHIP_ATTRIBUTE = "Ready to ship";

/**
 * Rings and bands get the ring size selector ("Ring", "Engagement Ring", "Band", "Wedding Bands"…).
 * Whole words only, so "Earrings" does not match.
 */
export const isRingProduct = (productType: string) => /\b(ring|band)s?\b/i.test(productType);
