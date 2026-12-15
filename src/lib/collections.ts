import "server-only";
import { getCollectionsWithProducts, getMenuCollections, isShopifyConfigured, type MenuCollectionLink, type ShopContext } from "@/lib/shopify";
import { FINE_JEWELRY_MENU } from "@/lib/site";

/** True while `next build` runs. */
const isBuild = () => process.env.NEXT_PHASE === "phase-production-build";

/**
 * During a production build with Shopify credentials, a Shopify error must fail the build
 * (we never want to deploy pages silently missing products). At runtime, or without
 * credentials, it is logged and the page falls back gracefully.
 */
function handle(error: unknown, label: string) {
  if (isBuild() && isShopifyConfigured()) throw error;
  console.error(`[shopify] ${label} failed:`, error);
}

/** Collections (by handle) that have at least one published product. */
export async function availableCollections(handles: readonly string[], ctx?: ShopContext): Promise<Set<string>> {
  try {
    return await getCollectionsWithProducts([...handles], ctx);
  } catch (error) {
    handle(error, "collection availability");
    return new Set();
  }
}

/** Runs a Shopify call and returns `fallback` if it throws (see `handle` for build behavior). */
export async function withFallback<T>(call: () => Promise<T>, fallback: T, label: string): Promise<T> {
  try {
    return await call();
  } catch (error) {
    handle(error, label);
    return fallback;
  }
}

/**
 * Collections of the "Fine Jewelry" Shopify menu. Never throws, not even during the build: a
 * failed or missing menu only hides its links (the header and footer still render).
 */
export async function fineJewelryCollections(): Promise<MenuCollectionLink[]> {
  try {
    return await getMenuCollections(FINE_JEWELRY_MENU);
  } catch (error) {
    console.error("[shopify] fine jewelry menu failed:", error);
    return [];
  }
}
