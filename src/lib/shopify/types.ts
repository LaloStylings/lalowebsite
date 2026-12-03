/**
 * Hand-written types for the Storefront API responses we use.
 * "Shopify*" types mirror the raw GraphQL shape; the rest are the normalized
 * shapes the site consumes (connections flattened to arrays).
 */

// ---------- Shared ----------

export type Money = {
  amount: string;
  currencyCode: string;
};

export type Image = {
  url: string;
  altText: string | null;
  width: number | null;
  height: number | null;
};

export type Seo = {
  title: string | null;
  description: string | null;
};

export type PageInfo = {
  hasNextPage: boolean;
  endCursor: string | null;
};

export type PriceRange = {
  minVariantPrice: Money;
  maxVariantPrice: Money;
};

export type Connection<T> = {
  nodes: T[];
};

export type PaginatedConnection<T> = Connection<T> & {
  pageInfo: PageInfo;
};

/** ProductCollectionSortKeys (Storefront API 2026-10). */
export type CollectionProductSortKey =
  | "BEST_SELLING"
  | "COLLECTION_DEFAULT"
  | "CREATED"
  | "ID"
  | "MANUAL"
  | "PRICE"
  | "RELEVANCE"
  | "TITLE";

/** ProductSortKeys (Storefront API 2026-10). */
export type ProductSortKey =
  | "BEST_SELLING"
  | "CREATED_AT"
  | "ID"
  | "PRICE"
  | "PRODUCT_TYPE"
  | "RELEVANCE"
  | "TITLE"
  | "UPDATED_AT"
  | "VENDOR";

// ---------- Raw API shapes ----------

export type ShopifyProductSummary = {
  id: string;
  handle: string;
  title: string;
  productType: string;
  availableForSale: boolean;
  featuredImage: Image | null;
  priceRange: PriceRange;
  compareAtPriceRange: PriceRange;
  variants: Connection<{ id: string }>;
};

export type ShopifyProductVariant = {
  id: string;
  title: string;
  availableForSale: boolean;
  price: Money;
  compareAtPrice: Money | null;
  selectedOptions: { name: string; value: string }[];
  image: Image | null;
};

export type ShopifyProduct = {
  id: string;
  handle: string;
  title: string;
  descriptionHtml: string;
  productType: string;
  tags: string[];
  seo: Seo;
  availableForSale: boolean;
  featuredImage: Image | null;
  images: Connection<Image>;
  options: { id: string; name: string; optionValues: { name: string }[] }[];
  variants: Connection<ShopifyProductVariant>;
  priceRange: PriceRange;
  compareAtPriceRange: PriceRange;
  stoneDetails: { value: string; type: string } | null;
};

export type ShopifyCollectionSummary = {
  id: string;
  handle: string;
  title: string;
  description: string;
  image: Image | null;
  seo: Seo;
  updatedAt: string;
};

export type ShopifyCollection = ShopifyCollectionSummary & {
  products: PaginatedConnection<ShopifyProductSummary>;
};

// ---------- Normalized shapes used by the site ----------

/** Product as shown in listings, grids and carousels. */
export type ProductSummary = Omit<ShopifyProductSummary, "variants"> & {
  /** Number of variants (counted up to the first 50). */
  variantCount: number;
};

export type ProductOption = {
  id: string;
  name: string;
  values: string[];
};

export type ProductVariant = ShopifyProductVariant;

/** Full product for the product page. */
export type Product = Omit<ShopifyProduct, "images" | "options" | "variants" | "stoneDetails"> & {
  images: Image[];
  options: ProductOption[];
  variants: ProductVariant[];
  /** Raw value of the custom.stone_details metafield, or null if not set. */
  stoneDetails: { value: string; type: string } | null;
};

export type CollectionSummary = ShopifyCollectionSummary;

export type Collection = ShopifyCollectionSummary & {
  products: ProductSummary[];
  pageInfo: PageInfo;
};

// ---------- Function options ----------

export type GetCollectionOptions = {
  sortKey?: CollectionProductSortKey;
  reverse?: boolean;
  first?: number;
  after?: string | null;
};

export type GetProductsOptions = {
  /** Storefront search syntax, e.g. "tag:ristic" or "title:lux*". */
  query?: string;
  first?: number;
  sortKey?: ProductSortKey;
  reverse?: boolean;
};
