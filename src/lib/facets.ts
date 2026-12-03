import type { ProductSummary } from "@/lib/shopify/types";

/**
 * Listing facets. Gemstone and center shape come from product tags
 * ("Gemstone: Diamond", "Center Shape: Oval Cut"); metal from the "Material" variant option.
 */
export const facetDefs = [
  { key: "gem", label: "Gemstone", tagPrefix: "Gemstone:" },
  { key: "shape", label: "Center Shape", tagPrefix: "Center Shape:" },
  { key: "metal", label: "Metal", option: "Material" },
] as const;

export type FacetKey = (typeof facetDefs)[number]["key"];
export type Selection = Record<FacetKey, string[]>;
export const emptySelection = (): Selection => ({ gem: [], shape: [], metal: [] });

export const sortOptions = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
] as const;
export type SortValue = (typeof sortOptions)[number]["value"];

/** Values of one facet for one product. */
export function productFacetValues(product: ProductSummary, key: FacetKey): string[] {
  const def = facetDefs.find((d) => d.key === key)!;
  if ("option" in def) return product.options[def.option] ?? [];
  return product.tags
    .filter((tag) => tag.toLowerCase().startsWith(def.tagPrefix.toLowerCase()))
    .map((tag) => tag.slice(def.tagPrefix.length).trim())
    .filter(Boolean);
}

/** Available values per facet with product counts, sorted alphabetically. */
export function facetValues(products: ProductSummary[]): Record<FacetKey, { value: string; count: number }[]> {
  const result = {} as Record<FacetKey, { value: string; count: number }[]>;
  for (const def of facetDefs) {
    const counts = new Map<string, number>();
    for (const product of products) {
      for (const value of new Set(productFacetValues(product, def.key))) counts.set(value, (counts.get(value) ?? 0) + 1);
    }
    result[def.key] = [...counts].map(([value, count]) => ({ value, count })).sort((a, b) => a.value.localeCompare(b.value));
  }
  return result;
}

/** Products matching every facet with a selection (any of the selected values within a facet). */
export function applySelection(products: ProductSummary[], selection: Selection): ProductSummary[] {
  return products.filter((product) =>
    facetDefs.every((def) => {
      const selected = selection[def.key];
      if (!selected.length) return true;
      const values = productFacetValues(product, def.key);
      return selected.some((value) => values.includes(value));
    }),
  );
}

export function applySort(products: ProductSummary[], sort: SortValue): ProductSummary[] {
  const price = (p: ProductSummary) => Number(p.priceRange.minVariantPrice.amount);
  const sorted = [...products];
  if (sort === "price-asc") sorted.sort((a, b) => price(a) - price(b));
  else if (sort === "price-desc") sorted.sort((a, b) => price(b) - price(a));
  else sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return sorted;
}

/** Reads the selection and sort from a URL query string (?gem=Diamond&metal=...&sort=price-asc). */
export function parseQuery(search: string): { selection: Selection; sort: SortValue } {
  const params = new URLSearchParams(search);
  const selection = emptySelection();
  for (const def of facetDefs) selection[def.key] = params.getAll(def.key);
  const sort = params.get("sort");
  return { selection, sort: sortOptions.some((o) => o.value === sort) ? (sort as SortValue) : "newest" };
}

export function toQuery(selection: Selection, sort: SortValue): string {
  const params = new URLSearchParams();
  for (const def of facetDefs) for (const value of selection[def.key]) params.append(def.key, value);
  if (sort !== "newest") params.set("sort", sort);
  const qs = params.toString();
  return qs ? `?${qs}` : "";
}
