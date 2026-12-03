import "server-only";
import { getCollectionsWithProducts } from "@/lib/shopify";

/**
 * Collections (by handle) that have at least one published product.
 * Never throws: if Shopify fails, it logs and treats every collection as empty,
 * so menus and sections hide instead of breaking the page.
 */
export async function availableCollections(handles: readonly string[]): Promise<Set<string>> {
  try {
    return await getCollectionsWithProducts([...handles]);
  } catch (error) {
    console.error("[collections] Could not check collection availability:", error);
    return new Set();
  }
}

/**
 * Runs a Shopify call and returns `fallback` if it throws, logging the error.
 * For sections that should disappear (not break the page) when Shopify fails.
 */
export async function withFallback<T>(call: () => Promise<T>, fallback: T, label: string): Promise<T> {
  try {
    return await call();
  } catch (error) {
    console.error(`[shopify] ${label} failed:`, error);
    return fallback;
  }
}
