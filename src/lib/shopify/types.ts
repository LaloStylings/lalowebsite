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
  hasPreviousPage: boolean;
  startCursor: string | null;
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
  createdAt: string;
  tags: string[];
  availableForSale: boolean;
  featuredImage: Image | null;
  images: Connection<Image>;
  collections: Connection<{ handle: string }>;
  options: { name: string; optionValues: { name: string; firstSelectableVariant: OptionVariant | null }[] }[];
  priceRange: PriceRange;
  compareAtPriceRange: PriceRange;
  variants: Connection<{ id: string }>;
  /** custom.hover_video metafield (file), or null if not set. The reference is {} when the file is not a video. */
  hoverVideo: { reference: { sources?: VideoSource[]; previewImage?: { url: string } | null } | null } | null;
};

/** One encoding of a Shopify video (several mp4 sizes plus an HLS playlist). */
export type VideoSource = { url: string; mimeType: string; width: number; height: number };

/** First variant that can be selected with one option value (its price and photo, if it has one). */
export type OptionVariant = {
  id: string;
  availableForSale: boolean;
  price: Money;
  image: Image | null;
};

export type ShopifyProductVariant = {
  id: string;
  title: string;
  sku: string | null;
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
  collections: Connection<{ handle: string; title: string }>;
  featuredImage: Image | null;
  images: Connection<Image>;
  options: { id: string; name: string; optionValues: { name: string }[] }[];
  variants: Connection<ShopifyProductVariant>;
  priceRange: PriceRange;
  compareAtPriceRange: PriceRange;
  stoneDetails: { value: string; type: string } | null;
  /** custom.ready_to_ship_size metafield (list of sizes as JSON, e.g. ["6","7"]; older products: a plain "6"), or null if not set. */
  readyToShipSizes: { value: string; type: string } | null;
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

/** A storefront filter (configured in Shopify's Search & Discovery app) with its values. */
export type ProductFilterGroup = {
  id: string;
  label: string;
  type: string;
  values: { id: string; label: string; count: number; input: string }[];
};

export type ShopifyCollection = ShopifyCollectionSummary & {
  products: PaginatedConnection<ShopifyProductSummary> & { filters: ProductFilterGroup[] };
};

/** custom.editorial_hero (file), custom.editorial_images (list of files) and custom.editorial_featured (product) as the Storefront API returns them. */
export type ShopifyEditorialMetafields = {
  editorialHero: { reference: { image?: Image | null } | null } | null;
  editorialImages: { references: Connection<{ image?: Image | null }> | null } | null;
  editorialFeatured: { reference: { handle?: string } | null } | null;
};

/**
 * Editorial layout of a collection: on when the hero photo is set. `images` are the featured photos
 * (only the first is shown, next to the featured product); `featuredHandle` is the featured product, if set.
 */
export type CollectionEditorial = { hero: Image; images: Image[]; featuredHandle: string | null };

/** Storefront menu item (Navigation): a collection link, with its image or, without one, its editorial hero. */
export type ShopifyMenuItem = {
  title: string;
  url: string | null;
  resource: {
    handle?: string;
    image?: Image | null;
    editorialHero?: { reference: { image?: Image | null } | null } | null;
  } | null;
};

/** A collection link of a Shopify menu, as the header and footer show it. */
export type MenuCollectionLink = { title: string; handle: string; image: Image | null };

// ---------- Normalized shapes used by the site ----------

/** Product as shown in listings, grids and carousels. */
export type ProductSummary = Omit<ShopifyProductSummary, "variants" | "images" | "options" | "collections" | "hoverVideo"> & {
  /** Handles of the collections the product belongs to (first 10). */
  collections: string[];
  /** Values of the "Material" option, each with its first selectable variant (metal swatches). */
  materials: { value: string; variant: OptionVariant | null }[];
  /** Number of variants (counted up to the first 50). */
  variantCount: number;
  /** Photo shown on hover in product cards: the first "on hand" photo (by alt text), else the second photo. */
  hoverImage: Image | null;
  /** True when hoverImage is an "on hand" photo: shown full-bleed, without padding or blend. */
  hoverIsLifestyle: boolean;
  /** Video shown on hover instead of hoverImage (custom.hover_video), or null if the product has none. */
  hoverVideo: { url: string; poster: string | null } | null;
  /** Option names and their values, e.g. { Material: ["Yellow Gold 14k"] }. */
  options: Record<string, string[]>;
};

export type ProductOption = {
  id: string;
  name: string;
  values: string[];
};

export type ProductVariant = ShopifyProductVariant;

/** Full product for the product page. */
export type Product = Omit<ShopifyProduct, "images" | "options" | "variants" | "stoneDetails" | "collections" | "readyToShipSizes"> & {
  /** First collection the product belongs to (for breadcrumbs and related products). */
  collection: { handle: string; title: string } | null;
  images: Image[];
  options: ProductOption[];
  variants: ProductVariant[];
  /** Raw value of the custom.stone_details metafield, or null if not set. */
  stoneDetails: { value: string; type: string } | null;
  /** Ring sizes ready to ship (custom.ready_to_ship_size), only values of RING_SIZES; [] if none. */
  readyToShipSizes: string[];
};

export type CollectionSummary = ShopifyCollectionSummary;

export type Collection = ShopifyCollectionSummary & {
  /** Editorial layout from the collection metafields, null without a hero photo. */
  editorial: CollectionEditorial | null;
  products: ProductSummary[];
  pageInfo: PageInfo;
  /** Filters available for this collection's products. */
  filters: ProductFilterGroup[];
};

/** A gift guide collection (handle "gift-guide-<slug>") with its season dates. */
export type GiftGuideCollection = CollectionSummary & {
  /** Handle without the "gift-guide-" prefix: the page is /gift-guides/<slug>. */
  slug: string;
  /** custom.guide_start and custom.guide_end (YYYY-MM-DD), null when missing or not a date. */
  start: string | null;
  end: string | null;
  /** At least one published product. */
  hasProducts: boolean;
};

export type ProductsPage = {
  products: ProductSummary[];
  pageInfo: PageInfo;
};

// ---------- Function options ----------

export type GetCollectionOptions = {
  sortKey?: CollectionProductSortKey;
  reverse?: boolean;
  /** Page size. */
  first?: number;
  /** Cursor for the next page. */
  after?: string | null;
  /** Cursor for the previous page (takes precedence over `after`). */
  before?: string | null;
  /** Active filters: each one is a value's `input` string from `filters`. */
  filters?: string[];
};

export type GetProductsOptions = {
  /** Storefront search syntax, e.g. "tag:ristic" or "title:lux*". */
  query?: string;
  first?: number;
  sortKey?: ProductSortKey;
  reverse?: boolean;
};

export type GetProductsPageOptions = GetProductsOptions & {
  after?: string | null;
  before?: string | null;
};

// ---------- Cart ----------

/** Custom data carried by a cart line (e.g. { key: "Ring Size", value: "6" }). */
export type CartLineAttribute = { key: string; value: string };

export type CartLine = {
  id: string;
  quantity: number;
  attributes: CartLineAttribute[];
  cost: { amountPerQuantity: Money; totalAmount: Money };
  merchandise: {
    id: string;
    title: string;
    selectedOptions: { name: string; value: string }[];
    image: Image | null;
    product: { id: string; handle: string; title: string; productType: string; featuredImage: Image | null };
  };
};

export type ShopifyCart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: { subtotalAmount: Money; totalAmount: Money };
  lines: Connection<CartLine>;
};

export type Cart = Omit<ShopifyCart, "lines"> & { lines: CartLine[] };

/** Shop Pay Installments for one variant (needs the unauthenticated_read_shop_pay_installments_pricing scope). */
export type Installments = {
  eligible: boolean;
  available: boolean;
  pricePerTerm: Money;
  installmentsCount: number | null;
};

// ---------- Markets and search ----------

/** A currency the storefront sells in, with the country used to request it (@inContext). */
export type MarketCurrency = { currency: string; country: string };

/** A store policy (Settings > Policies in Shopify). The body is HTML written in the Shopify admin. */
export type ShopPolicy = { title: string; body: string; url: string };

/** The four policies of /legals, keyed by their tab id; null when Shopify has none (or it is empty). */
export type ShopPolicies = Record<"privacy" | "terms" | "shipping" | "returns", ShopPolicy | null>;

export type PredictiveProduct = {
  id: string;
  handle: string;
  title: string;
  featuredImage: Image | null;
  priceRange: PriceRange;
};

export type PredictiveCollection = { id: string; handle: string; title: string; image: Image | null };

/** Live results for the search modal. */
export type PredictiveResults = {
  products: PredictiveProduct[];
  collections: PredictiveCollection[];
  queries: { text: string }[];
};
