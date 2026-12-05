import type { Dictionary } from "./en";
import { collectionHandles as h } from "@/lib/site";

/** Collections whose name is translated (dictionary "nav"); any other collection keeps its Shopify title. */
const translated: Record<string, keyof Pick<Dictionary["nav"], "newArrivals" | "statementRings" | "weddingBands" | "traditional" | "everyday">> = {
  [h.newArrivals]: "newArrivals",
  [h.statementRings]: "statementRings",
  [h.bands]: "weddingBands",
  [h.traditional]: "traditional",
  [h.everyday]: "everyday",
};

/**
 * Display name of a collection, the same in the menu, home, collection pages, product pages and
 * search: the dictionary name for the translated collections, otherwise the Shopify title
 * (Ristic and Hearts Crossing stay in English in every language).
 */
export function collectionName(handle: string, title: string, nav: Dictionary["nav"]) {
  const key = translated[handle];
  return key ? nav[key] : title;
}
