import type { CollectionProductSortKey, ProductSortKey } from "@/lib/shopify";

/** Sort options of the current site's listings, in the same order and wording. */
export const sortOptions = [
  { value: "", label: "Sort..." },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "date-asc", label: "By date from lowest to highest" },
  { value: "date-desc", label: "By date from highest to lowest" },
] as const;

export type SortValue = (typeof sortOptions)[number]["value"];

export type ListingParams = {
  sort: SortValue;
  filters: string[];
  after: string | null;
  before: string | null;
};

type RawSearchParams = Record<string, string | string[] | undefined>;

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value) ?? null;
const all = (value: string | string[] | undefined) => (Array.isArray(value) ? value : value ? [value] : []);

export function parseListingParams(searchParams: RawSearchParams): ListingParams {
  const sort = first(searchParams.sort) ?? "";
  return {
    sort: (sortOptions.some((o) => o.value === sort) ? sort : "") as SortValue,
    filters: all(searchParams.filter),
    after: first(searchParams.after),
    before: first(searchParams.before),
  };
}

export function collectionSort(sort: SortValue): { sortKey: CollectionProductSortKey; reverse: boolean } {
  switch (sort) {
    case "price-asc":
      return { sortKey: "PRICE", reverse: false };
    case "price-desc":
      return { sortKey: "PRICE", reverse: true };
    case "date-asc":
      return { sortKey: "CREATED", reverse: false };
    case "date-desc":
      return { sortKey: "CREATED", reverse: true };
    default:
      return { sortKey: "COLLECTION_DEFAULT", reverse: false };
  }
}

export function productSort(sort: SortValue): { sortKey: ProductSortKey; reverse: boolean } {
  switch (sort) {
    case "price-asc":
      return { sortKey: "PRICE", reverse: false };
    case "price-desc":
      return { sortKey: "PRICE", reverse: true };
    case "date-asc":
      return { sortKey: "CREATED_AT", reverse: false };
    default:
      return { sortKey: "CREATED_AT", reverse: true };
  }
}

/** Builds a listing URL keeping sort and filters; pagination cursors are optional. */
export function listingHref(
  basePath: string,
  params: Pick<ListingParams, "sort" | "filters">,
  cursor?: { after?: string | null; before?: string | null },
): string {
  const query = new URLSearchParams();
  if (params.sort) query.set("sort", params.sort);
  for (const filter of params.filters) query.append("filter", filter);
  if (cursor?.after) query.set("after", cursor.after);
  if (cursor?.before) query.set("before", cursor.before);
  const qs = query.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}
