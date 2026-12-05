import type { ProductFilterGroup, ProductSummary } from "@/lib/shopify/types";

/**
 * Listing facets, in the order of the filter bar. Piece type, metal and price come from the
 * collection's Storefront API filters (Shopify's Search & Discovery app; see listingFilters):
 * the values Shopify offers are the options. Gemstone and center shape come from product tags
 * ("Gemstone: Diamond", "Center Shape: Oval Cut"). Filtering runs in the browser over the full
 * product list, so the counts always match the grid.
 */
export const facetDefs = [
  { key: "type", icon: "ring" },
  { key: "metal", icon: "metal" },
  { key: "gem", icon: "gem", tagPrefix: "Gemstone:" },
  { key: "shape", icon: "shape", tagPrefix: "Center Shape:" },
] as const;

export type FacetKey = (typeof facetDefs)[number]["key"];
export type Selection = Record<FacetKey, string[]>;
export const emptySelection = (): Selection => ({ type: [], metal: [], gem: [], shape: [] });

/** Price range chosen by the visitor (whole units of the shop currency); null = no limit. */
export type PriceSelection = { min: number | null; max: number | null };
export const noPrice: PriceSelection = { min: null, max: null };

/**
 * The parts of the Storefront API filters the listing uses: the piece types, the metals (variant
 * option "Material" or "Metal") and the price bounds. Null when the API does not offer that
 * filter for the listing: the values then come from the products themselves.
 */
export type ListingFilters = {
  type: string[] | null;
  metal: string[] | null;
  price: { min: number; max: number } | null;
};

export const noListingFilters: ListingFilters = { type: null, metal: null, price: null };

/** Sort orders; labels come from the dictionary ("listing.sort"). "relevance" exists only on
 * search results, "featured" (the collection's own order) only on gift guides. */
export const sortOptions = [
  { value: "featured" },
  { value: "relevance" },
  { value: "newest" },
  { value: "price-asc" },
  { value: "price-desc" },
] as const;
export type SortValue = (typeof sortOptions)[number]["value"];

const isMetalOption = (name: string) => /^(material|metal)/i.test(name.trim());

/** Reads the Storefront API filters of a collection or a search (server side, see ListingFilters). */
export function listingFilters(groups: ProductFilterGroup[]): ListingFilters {
  const result: ListingFilters = { type: null, metal: null, price: null };
  for (const group of groups) {
    for (const value of group.values) {
      let input: {
        productType?: string;
        variantOption?: { name: string; value: string };
        price?: { min?: number; max?: number };
      };
      try {
        input = JSON.parse(value.input);
      } catch {
        continue;
      }
      if (typeof input.productType === "string") {
        (result.type ??= []).push(input.productType);
      } else if (input.variantOption && isMetalOption(input.variantOption.name)) {
        (result.metal ??= []).push(input.variantOption.value);
      } else if (input.price) {
        const min = Math.floor(Number(input.price.min ?? 0));
        const max = Math.ceil(Number(input.price.max ?? 0));
        if (Number.isFinite(min) && Number.isFinite(max) && max > min) result.price = { min, max };
      }
    }
  }
  return result;
}

/** Values of one facet for one product. */
export function productFacetValues(product: ProductSummary, key: FacetKey): string[] {
  if (key === "type") return product.productType ? [product.productType] : [];
  if (key === "metal") return product.materials.map((m) => m.value);
  const def = facetDefs.find((d) => d.key === key);
  if (!def || !("tagPrefix" in def)) return [];
  return product.tags
    .filter((tag) => tag.toLowerCase().startsWith(def.tagPrefix.toLowerCase()))
    .map((tag) => tag.slice(def.tagPrefix.length).trim())
    .filter(Boolean);
}

/**
 * Values per facet with their product counts. Type and metal list the values of the API filters
 * (in Shopify's order) that match at least one product; without them, and for gemstone and
 * shape, the values found on the products, sorted alphabetically.
 */
export function facetValues(products: ProductSummary[], filters: ListingFilters): Record<FacetKey, { value: string; count: number }[]> {
  const result = {} as Record<FacetKey, { value: string; count: number }[]>;
  for (const def of facetDefs) {
    const counts = new Map<string, number>();
    for (const product of products) {
      for (const value of new Set(productFacetValues(product, def.key))) counts.set(value, (counts.get(value) ?? 0) + 1);
    }
    const fromApi = def.key === "type" ? filters.type : def.key === "metal" ? filters.metal : null;
    result[def.key] = fromApi
      ? [...new Set(fromApi)].map((value) => ({ value, count: counts.get(value) ?? 0 })).filter((v) => v.count > 0)
      : [...counts].map(([value, count]) => ({ value, count })).sort((a, b) => a.value.localeCompare(b.value));
  }
  return result;
}

const minPrice = (p: ProductSummary) => Number(p.priceRange.minVariantPrice.amount);
const maxPrice = (p: ProductSummary) => Number(p.priceRange.maxVariantPrice.amount);

/** Price bounds of the listing: the API's price filter, or the products' lowest and highest prices. */
export function priceBounds(products: ProductSummary[], filters: ListingFilters): { min: number; max: number } | null {
  if (filters.price) return filters.price;
  if (!products.length) return null;
  const min = Math.floor(Math.min(...products.map(minPrice)));
  const max = Math.ceil(Math.max(...products.map(maxPrice)));
  return max > min ? { min, max } : null;
}

/**
 * Products matching every facet with a selection (any of the selected values within a facet)
 * and the price range (a product matches when any of its prices falls in the range).
 */
export function applySelection(products: ProductSummary[], selection: Selection, price: PriceSelection = noPrice): ProductSummary[] {
  return products.filter(
    (product) =>
      facetDefs.every((def) => {
        const selected = selection[def.key];
        if (!selected.length) return true;
        const values = productFacetValues(product, def.key);
        return selected.some((value) => values.includes(value));
      }) &&
      (price.min === null || maxPrice(product) >= price.min) &&
      (price.max === null || minPrice(product) <= price.max),
  );
}

/** "featured" and "relevance" keep the order the list came in (collection order, search relevance). */
export function applySort(products: ProductSummary[], sort: SortValue): ProductSummary[] {
  const sorted = [...products];
  if (sort === "price-asc") sorted.sort((a, b) => minPrice(a) - minPrice(b));
  else if (sort === "price-desc") sorted.sort((a, b) => minPrice(b) - minPrice(a));
  else if (sort === "newest") sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return sorted;
}

const PRICE_PARAMS = { min: "price_min", max: "price_max" } as const;

const readPrice = (value: string | null) => {
  if (value === null || value.trim() === "") return null;
  const n = Math.round(Number(value));
  return Number.isFinite(n) && n >= 0 ? n : null;
};

/** Reads the selection, price and sort from a URL query string (?metal=...&price_min=100&sort=price-asc). */
export function parseQuery(
  search: string,
  defaultSort: SortValue = "newest",
): { selection: Selection; price: PriceSelection; sort: SortValue } {
  const params = new URLSearchParams(search);
  const selection = emptySelection();
  for (const def of facetDefs) selection[def.key] = params.getAll(def.key);
  const price = { min: readPrice(params.get(PRICE_PARAMS.min)), max: readPrice(params.get(PRICE_PARAMS.max)) };
  const sort = params.get("sort");
  return { selection, price, sort: sortOptions.some((o) => o.value === sort) ? (sort as SortValue) : defaultSort };
}

/** Query string for a selection; `keep` carries other parameters (e.g. the search term "q"). */
export function toQuery(
  selection: Selection,
  price: PriceSelection,
  sort: SortValue,
  defaultSort: SortValue = "newest",
  keep?: URLSearchParams,
): string {
  const own = new Set<string>([...facetDefs.map((d) => d.key), PRICE_PARAMS.min, PRICE_PARAMS.max, "sort"]);
  const params = new URLSearchParams();
  for (const [key, value] of keep ?? []) if (!own.has(key)) params.append(key, value);
  for (const def of facetDefs) for (const value of selection[def.key]) params.append(def.key, value);
  if (price.min !== null) params.set(PRICE_PARAMS.min, String(price.min));
  if (price.max !== null) params.set(PRICE_PARAMS.max, String(price.max));
  if (sort !== defaultSort) params.set("sort", sort);
  const qs = params.toString();
  return qs ? `?${qs}` : "";
}
