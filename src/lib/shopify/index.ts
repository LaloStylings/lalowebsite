import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { shopifyFetch } from "./client";
import { pageShopContext, type ShopContext } from "./context";
import { EDITORIAL_FEATURED_METAFIELD, EDITORIAL_HERO_METAFIELD, EDITORIAL_IMAGES_METAFIELD, GUIDE_END_METAFIELD, GUIDE_START_METAFIELD, RING_SIZES, TAGS } from "./constants";
import { preferredCountryForCurrency } from "@/i18n/config";
import { giftGuides } from "@/lib/site";
import { COLLECTION_SUMMARY, IMAGE, PRICE_RANGE, PRODUCT, PRODUCT_SUMMARY, withFragments } from "./fragments";
import type {
  Collection,
  CollectionEditorial,
  CollectionProductSortKey,
  Installments,
  MarketCurrency,
  MenuCollectionLink,
  PredictiveResults,
  ProductSortKey,
  CollectionSummary,
  Connection,
  GetCollectionOptions,
  GetProductsOptions,
  GetProductsPageOptions,
  GiftGuideCollection,
  PaginatedConnection,
  ProductFilterGroup,
  ProductsPage,
  PageInfo,
  Product,
  ProductSummary,
  ShopifyCollection,
  ShopifyCollectionSummary,
  ShopifyEditorialMetafields,
  ShopifyMenuItem,
  ShopifyProduct,
  ShopifyProductSummary,
  ShopPolicies,
  ShopPolicy,
} from "./types";

export { isShopifyConfigured, ShopifyError } from "./client";
export { shopContext, type ShopContext } from "./context";
export { SHOPIFY_API_VERSION, TAGS } from "./constants";
export { formatPrice } from "./format";
export type * from "./types";

/*
 * Every function takes an optional ShopContext (market + language, sent with @inContext).
 * Without it, the context comes from the page's /[lang]/[country] root params.
 * Every function caches its result with Next's "use cache":
 * revalidated in the background after 1 hour (cacheLife "hours") and tagged
 * per resource so it can be purged on demand with revalidateTag().
 * Without credentials they return null / [] and never throw.
 */

// ---------- Normalizers ----------

/** The metal option: "Material" (or a translated name containing "metal"). */
const isMaterialOption = (name: string) => /^(material|metal)/i.test(name.trim());

const HOVER_VIDEO_MAX_WIDTH = 1080;

/** The widest mp4 up to HOVER_VIDEO_MAX_WIDTH, else the narrowest one; null without an mp4. */
function toHoverVideo(metafield: ShopifyProductSummary["hoverVideo"]): ProductSummary["hoverVideo"] {
  const video = metafield?.reference;
  const sources = (video?.sources ?? []).filter((s) => s.mimeType === "video/mp4").sort((a, b) => a.width - b.width);
  const source = sources.findLast((s) => s.width <= HOVER_VIDEO_MAX_WIDTH) ?? sources[0];
  return source ? { url: source.url, poster: video?.previewImage?.url ?? null } : null;
}

function toProductSummary({ variants, images, options, collections, hoverVideo, ...product }: ShopifyProductSummary): ProductSummary {
  const material = options.find((o) => isMaterialOption(o.name));
  const onHand = images.nodes.find((image) => /on hand/i.test(image.altText ?? ""));
  return {
    ...product,
    collections: collections.nodes.map((c) => c.handle),
    materials: material?.optionValues.map((v) => ({ value: v.name, variant: v.firstSelectableVariant })) ?? [],
    variantCount: variants.nodes.length,
    hoverImage: onHand ?? images.nodes[1] ?? null,
    hoverIsLifestyle: Boolean(onHand),
    hoverVideo: toHoverVideo(hoverVideo),
    options: Object.fromEntries(options.map((o) => [o.name, o.optionValues.map((v) => v.name)])),
  };
}

/**
 * Ready-to-ship ring sizes from custom.ready_to_ship_size: a JSON list (["6","7"]) or, in the older
 * single-text format, a plain "6". Only values of RING_SIZES are kept; empty or invalid gives [].
 */
function toReadyToShipSizes(value: string | undefined): string[] {
  const raw = value?.trim();
  if (!raw) return [];
  let values: unknown;
  try {
    values = JSON.parse(raw);
  } catch {
    values = raw;
  }
  const list = Array.isArray(values) ? values : [values];
  const sizes = list.map((v) => String(v).trim()).filter((v) => (RING_SIZES as readonly string[]).includes(v));
  return [...new Set(sizes)];
}

function toProduct({ collections, readyToShipSizes, ...product }: ShopifyProduct): Product {
  return {
    ...product,
    readyToShipSizes: toReadyToShipSizes(readyToShipSizes?.value),
    collection: collections.nodes[0] ?? null,
    images: product.images.nodes,
    options: product.options.map((o) => ({ id: o.id, name: o.name, values: o.optionValues.map((v) => v.name) })),
    variants: product.variants.nodes,
  };
}

const EMPTY_PAGE: PageInfo = { hasNextPage: false, hasPreviousPage: false, startCursor: null, endCursor: null };

// ---------- Collections ----------

const PAGE_INFO = /* GraphQL */ `
  pageInfo {
    hasNextPage
    hasPreviousPage
    startCursor
    endCursor
  }
`;

const GET_COLLECTION = withFragments(
  /* GraphQL */ `
    query GetCollection(
      $handle: String!
      $first: Int
      $last: Int
      $after: String
      $before: String
      $sortKey: ProductCollectionSortKeys
      $reverse: Boolean
      $filters: [ProductFilter!]
    ) {
      collection(handle: $handle) {
        ...CollectionSummaryFields
        editorialHero: metafield(namespace: "${EDITORIAL_HERO_METAFIELD.namespace}", key: "${EDITORIAL_HERO_METAFIELD.key}") {
          reference {
            ... on MediaImage {
              image {
                ...ImageFields
              }
            }
          }
        }
        editorialImages: metafield(namespace: "${EDITORIAL_IMAGES_METAFIELD.namespace}", key: "${EDITORIAL_IMAGES_METAFIELD.key}") {
          references(first: 20) {
            nodes {
              ... on MediaImage {
                image {
                  ...ImageFields
                }
              }
            }
          }
        }
        editorialFeatured: metafield(namespace: "${EDITORIAL_FEATURED_METAFIELD.namespace}", key: "${EDITORIAL_FEATURED_METAFIELD.key}") {
          reference {
            ... on Product {
              handle
            }
          }
        }
        products(
          first: $first
          last: $last
          after: $after
          before: $before
          sortKey: $sortKey
          reverse: $reverse
          filters: $filters
        ) {
          nodes {
            ...ProductSummaryFields
          }
          filters {
            id
            label
            type
            values {
              id
              label
              count
              input
            }
          }
          ${PAGE_INFO}
        }
      }
    }
  `,
  [COLLECTION_SUMMARY, PRODUCT_SUMMARY],
);

/** Parses filter `input` strings (JSON from Shopify) into ProductFilter objects, skipping invalid ones. */
function parseFilters(filters: string[]): unknown[] {
  return filters.flatMap((input) => {
    try {
      return [JSON.parse(input)];
    } catch {
      return [];
    }
  });
}

/**
 * A collection with its products, paginated with `first` + `after` (next) or `before` (previous),
 * optionally filtered with Shopify's storefront filters. Null if it does not exist.
 */
export async function getCollection(
  handle: string,
  {
    sortKey = "COLLECTION_DEFAULT",
    reverse = false,
    first = 24,
    after = null,
    before = null,
    filters = [],
  }: GetCollectionOptions = {},
  ctx?: ShopContext,
): Promise<Collection | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.collections, TAGS.products);
  const context = ctx ?? (await pageShopContext());

  const page = before ? { last: first, before } : { first, after };
  const data = await shopifyFetch<{ collection: (ShopifyCollection & ShopifyEditorialMetafields) | null }>(GET_COLLECTION, {
    handle,
    ...page,
    sortKey,
    reverse,
    filters: parseFilters(filters),
  }, { context });
  if (!data?.collection) return null;

  const { products, editorialHero, editorialImages, editorialFeatured, ...collection } = data.collection;
  return {
    ...collection,
    editorial: toEditorial({ editorialHero, editorialImages, editorialFeatured }),
    products: products.nodes.map(toProductSummary),
    pageInfo: products.pageInfo ?? EMPTY_PAGE,
    filters: products.filters ?? [],
  };
}

/**
 * Which of the given collection handles exist and have at least one published product.
 * Used to hide menu items, tiles and sections for empty collections.
 */
export async function getCollectionsWithProducts(handles: string[], ctx?: ShopContext): Promise<Set<string>> {
  const results = await Promise.all(handles.map((handle) => getCollection(handle, { first: 1 }, ctx)));
  return new Set(handles.filter((_, i) => (results[i]?.products.length ?? 0) > 0));
}

const GET_COLLECTIONS = withFragments(
  /* GraphQL */ `
    query GetCollections($first: Int!) {
      collections(first: $first, sortKey: TITLE) {
        nodes {
          ...CollectionSummaryFields
        }
      }
    }
  `,
  [COLLECTION_SUMMARY],
);

/** Collections published to the storefront's sales channel (the API only returns those), sorted by title. */
export async function getCollections(ctx?: ShopContext): Promise<CollectionSummary[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.collections);
  const context = ctx ?? (await pageShopContext());

  const data = await shopifyFetch<{ collections: Connection<ShopifyCollectionSummary> }>(GET_COLLECTIONS, {
    first: 100,
  }, { context });
  return data?.collections.nodes ?? [];
}

const COUNT_COLLECTION_PRODUCTS = /* GraphQL */ `
  query CountCollectionProducts($handle: String!, $after: String) {
    collection(handle: $handle) {
      products(first: 250, after: $after) {
        nodes {
          id
        }
        ${PAGE_INFO}
      }
    }
  }
`;

/**
 * Number of products in a collection. The Storefront API has no count field on
 * Collection, so this pages through product ids (up to 1,000).
 */
export async function countCollectionProducts(handle: string, ctx?: ShopContext): Promise<number> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.collections, TAGS.products);
  const context = ctx ?? (await pageShopContext());

  let count = 0;
  let after: string | null = null;
  for (let page = 0; page < 4; page++) {
    const data: {
      collection: { products: Connection<{ id: string }> & { pageInfo: PageInfo } } | null;
    } | null = await shopifyFetch(COUNT_COLLECTION_PRODUCTS, { handle, after }, { context });
    const products: (Connection<{ id: string }> & { pageInfo: PageInfo }) | undefined = data?.collection?.products;
    if (!products) break;
    count += products.nodes.length;
    if (!products.pageInfo.hasNextPage) break;
    after = products.pageInfo.endCursor;
  }
  return count;
}

// ---------- Products ----------

const GET_PRODUCT = withFragments(
  /* GraphQL */ `
    query GetProduct($handle: String!) {
      product(handle: $handle) {
        ...ProductFields
      }
    }
  `,
  [PRODUCT],
);

/** Full product for the product page. Null if it does not exist or is not published. */
export async function getProduct(handle: string, ctx?: ShopContext): Promise<Product | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.products, TAGS.product(handle));
  const context = ctx ?? (await pageShopContext());

  const data = await shopifyFetch<{ product: ShopifyProduct | null }>(GET_PRODUCT, { handle }, { context });
  return data?.product ? toProduct(data.product) : null;
}

const GET_PRODUCTS = withFragments(
  /* GraphQL */ `
    query GetProducts($first: Int!, $query: String, $sortKey: ProductSortKeys, $reverse: Boolean) {
      products(first: $first, query: $query, sortKey: $sortKey, reverse: $reverse) {
        nodes {
          ...ProductSummaryFields
        }
      }
    }
  `,
  [PRODUCT_SUMMARY],
);

/** Products for listings and search. `query` uses Shopify's search syntax. */
export async function getProducts({
  query,
  first = 24,
  sortKey = query ? "RELEVANCE" : "CREATED_AT",
  reverse = !query,
}: GetProductsOptions = {}, ctx?: ShopContext): Promise<ProductSummary[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.products);
  const context = ctx ?? (await pageShopContext());

  const data = await shopifyFetch<{ products: Connection<ShopifyProductSummary> }>(GET_PRODUCTS, {
    first,
    query: query ?? null,
    sortKey,
    reverse,
  }, { context });
  return data?.products.nodes.map(toProductSummary) ?? [];
}

const GET_PRODUCTS_PAGE = withFragments(
  /* GraphQL */ `
    query GetProductsPage(
      $first: Int
      $last: Int
      $after: String
      $before: String
      $query: String
      $sortKey: ProductSortKeys
      $reverse: Boolean
    ) {
      products(first: $first, last: $last, after: $after, before: $before, query: $query, sortKey: $sortKey, reverse: $reverse) {
        nodes {
          ...ProductSummaryFields
        }
        ${PAGE_INFO}
      }
    }
  `,
  [PRODUCT_SUMMARY],
);

/** Paginated version of getProducts, for the "all products" listing. */
export async function getProductsPage({
  query,
  first = 24,
  sortKey = query ? "RELEVANCE" : "CREATED_AT",
  reverse = !query,
  after = null,
  before = null,
}: GetProductsPageOptions = {}, ctx?: ShopContext): Promise<ProductsPage> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.products);
  const context = ctx ?? (await pageShopContext());

  const page = before ? { last: first, before } : { first, after };
  const data = await shopifyFetch<{ products: PaginatedConnection<ShopifyProductSummary> }>(GET_PRODUCTS_PAGE, {
    ...page,
    query: query ?? null,
    sortKey,
    reverse,
  }, { context });
  return {
    products: data?.products.nodes.map(toProductSummary) ?? [],
    pageInfo: data?.products.pageInfo ?? EMPTY_PAGE,
  };
}

const GET_RELATED_PRODUCTS = withFragments(
  /* GraphQL */ `
    query GetRelatedProducts($handle: String!, $first: Int!) {
      product(handle: $handle) {
        id
        collections(first: 1) {
          nodes {
            products(first: $first) {
              nodes {
                ...ProductSummaryFields
              }
            }
          }
        }
      }
    }
  `,
  [PRODUCT_SUMMARY],
);

/**
 * Products from the same collection as the given product (its first collection),
 * excluding the product itself. Empty if the product has no collection.
 */
export async function getRelatedProducts(handle: string, first = 8, ctx?: ShopContext): Promise<ProductSummary[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.products, TAGS.collections, TAGS.product(handle));
  const context = ctx ?? (await pageShopContext());

  const data = await shopifyFetch<{
    product: { id: string; collections: Connection<{ products: Connection<ShopifyProductSummary> }> } | null;
  }>(GET_RELATED_PRODUCTS, { handle, first: first + 1 }, { context });

  const product = data?.product;
  const products = product?.collections.nodes[0]?.products.nodes ?? [];
  return products
    .filter((p) => p.id !== product?.id)
    .slice(0, first)
    .map(toProductSummary);
}

// ---------- Full listings (for in-memory filtering) ----------

const GET_COLLECTION_PRODUCTS = withFragments(
  /* GraphQL */ `
    query GetCollectionProducts($handle: String!, $after: String, $sortKey: ProductCollectionSortKeys, $reverse: Boolean) {
      collection(handle: $handle) {
        ...CollectionSummaryFields
        editorialHero: metafield(namespace: "${EDITORIAL_HERO_METAFIELD.namespace}", key: "${EDITORIAL_HERO_METAFIELD.key}") {
          reference {
            ... on MediaImage {
              image {
                ...ImageFields
              }
            }
          }
        }
        editorialImages: metafield(namespace: "${EDITORIAL_IMAGES_METAFIELD.namespace}", key: "${EDITORIAL_IMAGES_METAFIELD.key}") {
          references(first: 20) {
            nodes {
              ... on MediaImage {
                image {
                  ...ImageFields
                }
              }
            }
          }
        }
        editorialFeatured: metafield(namespace: "${EDITORIAL_FEATURED_METAFIELD.namespace}", key: "${EDITORIAL_FEATURED_METAFIELD.key}") {
          reference {
            ... on Product {
              handle
            }
          }
        }
        products(first: 250, after: $after, sortKey: $sortKey, reverse: $reverse) {
          nodes {
            ...ProductSummaryFields
          }
          ${PAGE_INFO}
        }
      }
    }
  `,
  [COLLECTION_SUMMARY, PRODUCT_SUMMARY],
);

/** Editorial layout from the collection metafields: null without a hero photo (files that are not images are skipped). */
function toEditorial({ editorialHero, editorialImages, editorialFeatured }: Partial<ShopifyEditorialMetafields>): CollectionEditorial | null {
  const hero = editorialHero?.reference?.image;
  if (!hero) return null;
  const images = (editorialImages?.references?.nodes ?? []).flatMap((node) => (node.image ? [node.image] : []));
  return { hero, images, featuredHandle: editorialFeatured?.reference?.handle ?? null };
}

/**
 * A collection with all its products (up to 1,000), in the given order.
 * Listings filter and paginate this list in memory: the catalog is small and
 * filters by tag ("Gemstone: X") and option (Material) need every product.
 * `collection.editorial` comes from the editorial metafields (null when the hero photo is not set).
 */
export async function getCollectionProducts(
  handle: string,
  sortKey: CollectionProductSortKey = "COLLECTION_DEFAULT",
  reverse = false,
  ctx?: ShopContext,
): Promise<{ collection: CollectionSummary & { editorial: CollectionEditorial | null }; products: ProductSummary[] } | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.collections, TAGS.products);
  const context = ctx ?? (await pageShopContext());

  let collection: (CollectionSummary & { editorial: CollectionEditorial | null }) | null = null;
  const products: ProductSummary[] = [];
  let after: string | null = null;
  for (let page = 0; page < 4; page++) {
    const data: { collection: (ShopifyCollection & ShopifyEditorialMetafields) | null } | null = await shopifyFetch(GET_COLLECTION_PRODUCTS, {
      handle,
      after,
      sortKey,
      reverse,
    }, { context });
    if (!data?.collection) break;
    const { products: connection, editorialHero, editorialImages, editorialFeatured, ...summary }: ShopifyCollection & ShopifyEditorialMetafields =
      data.collection;
    collection = { ...summary, editorial: toEditorial({ editorialHero, editorialImages, editorialFeatured }) };
    products.push(...connection.nodes.map(toProductSummary));
    if (!connection.pageInfo.hasNextPage) break;
    after = connection.pageInfo.endCursor;
  }
  return collection ? { collection, products } : null;
}

const GET_ALL_PRODUCTS = withFragments(
  /* GraphQL */ `
    query GetAllProducts($after: String, $sortKey: ProductSortKeys, $reverse: Boolean) {
      products(first: 250, after: $after, sortKey: $sortKey, reverse: $reverse) {
        nodes {
          ...ProductSummaryFields
        }
        ${PAGE_INFO}
      }
    }
  `,
  [PRODUCT_SUMMARY],
);

/** Every published product (up to 1,000), in the given order. */
export async function getAllProducts(sortKey: ProductSortKey = "CREATED_AT", reverse = true, ctx?: ShopContext): Promise<ProductSummary[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.products);
  const context = ctx ?? (await pageShopContext());

  const products: ProductSummary[] = [];
  let after: string | null = null;
  for (let page = 0; page < 4; page++) {
    const data: { products: PaginatedConnection<ShopifyProductSummary> } | null = await shopifyFetch(GET_ALL_PRODUCTS, {
      after,
      sortKey,
      reverse,
    }, { context });
    if (!data) break;
    products.push(...data.products.nodes.map(toProductSummary));
    if (!data.products.pageInfo.hasNextPage) break;
    after = data.products.pageInfo.endCursor;
  }
  return products;
}

/** The most recently added product of a collection (for the mega menu), or null. */
export async function getLatestProduct(handle: string, ctx?: ShopContext): Promise<ProductSummary | null> {
  const collection = await getCollection(handle, { first: 1, sortKey: "CREATED", reverse: true }, ctx);
  return collection?.products[0] ?? null;
}

// ---------- Shop Pay Installments ----------

const GET_INSTALLMENTS = /* GraphQL */ `
  query GetInstallments($handle: String!) {
    product(handle: $handle) {
      variants(first: 100) {
        nodes {
          id
          shopPayInstallmentsPricing {
            available
            eligible
            pricePerTerm {
              amount
              currencyCode
            }
            installmentsCount {
              count
            }
          }
        }
      }
    }
  }
`;

/**
 * Shop Pay Installments per variant id. Kept out of getProduct on purpose: it needs an
 * extra access scope, and a missing scope must not break the product page.
 * Returns an empty object when the data is unavailable.
 */
export async function getInstallments(handle: string, ctx?: ShopContext): Promise<Record<string, Installments>> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.products, TAGS.product(handle));
  const context = ctx ?? (await pageShopContext());

  try {
    const data = await shopifyFetch<{
      product: {
        variants: Connection<{
          id: string;
          shopPayInstallmentsPricing: {
            available: boolean;
            eligible: boolean;
            pricePerTerm: Installments["pricePerTerm"];
            installmentsCount: { count: number } | null;
          } | null;
        }>;
      } | null;
    }>(GET_INSTALLMENTS, { handle }, { context });
    const result: Record<string, Installments> = {};
    for (const variant of data?.product?.variants.nodes ?? []) {
      const pricing = variant.shopPayInstallmentsPricing;
      if (!pricing) continue;
      result[variant.id] = {
        available: pricing.available,
        eligible: pricing.eligible,
        pricePerTerm: pricing.pricePerTerm,
        installmentsCount: pricing.installmentsCount?.count ?? null,
      };
    }
    return result;
  } catch (error) {
    console.warn("[shopify] Shop Pay Installments unavailable:", error instanceof Error ? error.message : error);
    return {};
  }
}

// ---------- Markets (Shopify Markets) ----------

const GET_LOCALIZATION = /* GraphQL */ `
  query GetLocalization {
    localization {
      availableCountries {
        isoCode
        currency {
          isoCode
        }
      }
    }
  }
`;

/**
 * Currencies the store sells in, read from Shopify Markets (one entry per currency, with the
 * country used to request it). A new market (e.g. Mexico in MXN) appears here as soon as it is
 * active in Shopify. Falls back to USD when Shopify is not configured.
 */
export async function getCurrencies(): Promise<MarketCurrency[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.markets);

  const data = await shopifyFetch<{
    localization: { availableCountries: { isoCode: string; currency: { isoCode: string } }[] };
  }>(GET_LOCALIZATION);
  const countries = data?.localization.availableCountries ?? [];
  if (!countries.length) return [{ currency: "USD", country: "US" }];

  const byCurrency = new Map<string, string>();
  for (const { isoCode, currency } of countries) {
    const preferred = preferredCountryForCurrency[currency.isoCode];
    if (!byCurrency.has(currency.isoCode) || isoCode === preferred) byCurrency.set(currency.isoCode, isoCode);
  }
  // USD first, then the rest alphabetically.
  return [...byCurrency]
    .map(([currency, country]) => ({ currency, country }))
    .sort((a, b) => (a.currency === "USD" ? -1 : b.currency === "USD" ? 1 : a.currency.localeCompare(b.currency)));
}

// ---------- Menus ----------

const GET_MENU_COLLECTIONS = withFragments(
  /* GraphQL */ `
    query GetMenuCollections($handle: String!) {
      menu(handle: $handle) {
        items {
          title
          url
          resource {
            ... on Collection {
              handle
              image {
                ...ImageFields
              }
              editorialHero: metafield(namespace: "${EDITORIAL_HERO_METAFIELD.namespace}", key: "${EDITORIAL_HERO_METAFIELD.key}") {
                reference {
                  ... on MediaImage {
                    image {
                      ...ImageFields
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  `,
  [IMAGE],
);

/** Handle of a menu item that links to a collection: its resource, or a /collections/<handle> URL. */
function menuItemHandle({ resource, url }: ShopifyMenuItem): string | null {
  if (resource?.handle) return resource.handle;
  try {
    return url ? (new URL(url, "https://shop.invalid").pathname.match(/^\/collections\/([^/]+)\/?$/)?.[1] ?? null) : null;
  } catch {
    return null;
  }
}

/**
 * Collection links of a Shopify menu (Online Store > Navigation), in the menu's order and the
 * page's language. Items that are not collections are skipped. Each link carries the collection
 * image or, without one, its editorial hero. [] when the menu does not exist or Shopify is not
 * configured; throws on API errors (e.g. a token without unauthenticated_read_content).
 * Shopify has no menu webhook: the "hours" cache life refreshes menu edits, and the collections
 * tag (collection webhooks) refreshes titles and images.
 */
export async function getMenuCollections(handle: string, ctx?: ShopContext): Promise<MenuCollectionLink[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.collections);
  const context = ctx ?? (await pageShopContext());

  const data = await shopifyFetch<{ menu: { items: ShopifyMenuItem[] } | null }>(GET_MENU_COLLECTIONS, { handle }, { context });
  return (data?.menu?.items ?? []).flatMap((item) => {
    const itemHandle = menuItemHandle(item);
    if (!itemHandle) return [];
    const image = item.resource?.image ?? item.resource?.editorialHero?.reference?.image ?? null;
    return [{ title: item.title, handle: itemHandle, image }];
  });
}

// ---------- Gift guides ----------

const GET_COLLECTION_HANDLES = /* GraphQL */ `
  query GetCollectionHandles($after: String) {
    collections(first: 250, after: $after) {
      nodes {
        handle
      }
      ${PAGE_INFO}
    }
  }
`;

const GET_GIFT_GUIDE = withFragments(
  /* GraphQL */ `
    query GetGiftGuide($handle: String!) {
      collection(handle: $handle) {
        ...CollectionSummaryFields
        guideStart: metafield(namespace: "${GUIDE_START_METAFIELD.namespace}", key: "${GUIDE_START_METAFIELD.key}") {
          value
        }
        guideEnd: metafield(namespace: "${GUIDE_END_METAFIELD.namespace}", key: "${GUIDE_END_METAFIELD.key}") {
          value
        }
        products(first: 1) {
          nodes {
            id
          }
        }
      }
    }
  `,
  [COLLECTION_SUMMARY],
);

/** A date metafield value (YYYY-MM-DD), or null. */
const toDate = (field: { value: string } | null) => (field && /^\d{4}-\d{2}-\d{2}$/.test(field.value.trim()) ? field.value.trim() : null);

/**
 * Every gift guide collection (handle starting with giftGuides.handlePrefix), with its title,
 * description and image in the page's language (@inContext), its season dates and whether it has
 * published products. The Storefront API cannot filter collections by handle, so this lists the
 * handles first (up to 1,000) and then reads each guide. Cached for an hour like the collections.
 */
export async function getGiftGuides(ctx?: ShopContext): Promise<GiftGuideCollection[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.collections, TAGS.products);
  const context = ctx ?? (await pageShopContext());

  const handles: string[] = [];
  let after: string | null = null;
  for (let page = 0; page < 4; page++) {
    const data: { collections: PaginatedConnection<{ handle: string }> } | null = await shopifyFetch(
      GET_COLLECTION_HANDLES,
      { after },
      { context },
    );
    if (!data) break;
    handles.push(...data.collections.nodes.map((c) => c.handle).filter((h) => h.startsWith(giftGuides.handlePrefix)));
    if (!data.collections.pageInfo.hasNextPage) break;
    after = data.collections.pageInfo.endCursor;
  }

  const guides = await Promise.all(
    handles.map(async (handle) => {
      const data = await shopifyFetch<{
        collection:
          | (ShopifyCollectionSummary & {
              guideStart: { value: string } | null;
              guideEnd: { value: string } | null;
              products: Connection<{ id: string }>;
            })
          | null;
      }>(GET_GIFT_GUIDE, { handle }, { context });
      if (!data?.collection) return null;
      const { guideStart, guideEnd, products, ...collection } = data.collection;
      return {
        ...collection,
        slug: handle.slice(giftGuides.handlePrefix.length),
        start: toDate(guideStart),
        end: toDate(guideEnd),
        hasProducts: products.nodes.length > 0,
      } satisfies GiftGuideCollection;
    }),
  );
  return guides.filter((guide): guide is GiftGuideCollection => guide !== null && guide.slug !== "");
}

// ---------- Policies ----------

const GET_POLICIES = /* GraphQL */ `
  query GetPolicies {
    shop {
      privacyPolicy {
        title
        body
        url
      }
      termsOfService {
        title
        body
        url
      }
      shippingPolicy {
        title
        body
        url
      }
      refundPolicy {
        title
        body
        url
      }
    }
  }
`;

/** A policy with no text (only tags or spaces) counts as missing. */
const withText = (policy: ShopPolicy | null): ShopPolicy | null =>
  policy && policy.body.replace(/<[^>]*>|&nbsp;|\s/g, "") ? policy : null;

/**
 * Privacy, terms, shipping and refund policies from Shopify, in the page's language when the
 * policy is translated (@inContext). A policy that is missing or empty comes back as null, so
 * /legals can show its own text instead. Cached for an hour.
 */
export async function getShopPolicies(ctx?: ShopContext): Promise<ShopPolicies> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.policies);
  const context = ctx ?? (await pageShopContext());

  const data = await shopifyFetch<{
    shop: Record<"privacyPolicy" | "termsOfService" | "shippingPolicy" | "refundPolicy", ShopPolicy | null>;
  }>(GET_POLICIES, {}, { context });
  const shop = data?.shop;
  return {
    privacy: withText(shop?.privacyPolicy ?? null),
    terms: withText(shop?.termsOfService ?? null),
    shipping: withText(shop?.shippingPolicy ?? null),
    returns: withText(shop?.refundPolicy ?? null),
  };
}

// ---------- Search ----------

const PREDICTIVE_SEARCH = withFragments(
  /* GraphQL */ `
    query PredictiveSearch($query: String!, $limit: Int!) {
      predictiveSearch(query: $query, limit: $limit, limitScope: EACH, types: [PRODUCT, COLLECTION, QUERY], unavailableProducts: LAST) {
        products {
          id
          handle
          title
          featuredImage {
            ...ImageFields
          }
          priceRange {
            ...PriceRangeFields
          }
        }
        collections {
          id
          handle
          title
          image {
            ...ImageFields
          }
        }
        queries {
          text
        }
      }
    }
  `,
  [IMAGE, PRICE_RANGE],
);

/**
 * Live results while typing (products, collections and query suggestions). Shopify's
 * predictive search matches partial words and corrects small typos on its own; there is no
 * argument to tune it. Sold-out products are listed last.
 */
export async function predictiveSearch(query: string, ctx: ShopContext, limit = 6): Promise<PredictiveResults> {
  "use cache";
  cacheLife("minutes");
  cacheTag(TAGS.products, TAGS.collections);

  const empty: PredictiveResults = { products: [], collections: [], queries: [] };
  const term = query.trim();
  if (!term) return empty;
  const data = await shopifyFetch<{ predictiveSearch: PredictiveResults | null }>(
    PREDICTIVE_SEARCH,
    { query: term, limit },
    { context: ctx },
  );
  return data?.predictiveSearch ?? empty;
}

const SEARCH_PRODUCTS = withFragments(
  /* GraphQL */ `
    query SearchProducts($query: String!, $after: String) {
      search(query: $query, first: 250, after: $after, types: [PRODUCT], unavailableProducts: LAST) {
        nodes {
          ... on Product {
            ...ProductSummaryFields
          }
        }
        ${PAGE_INFO}
      }
    }
  `,
  [PRODUCT_SUMMARY],
);

/**
 * Every product matching a search (up to 1,000), in relevance order, for the /search page.
 * Uses Shopify's storefront search, which tolerates typos like the predictive search.
 */
export async function searchProducts(query: string, ctx?: ShopContext): Promise<ProductSummary[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(TAGS.products);
  const context = ctx ?? (await pageShopContext());

  const term = query.trim();
  const products: ProductSummary[] = [];
  if (!term) return products;
  let after: string | null = null;
  for (let page = 0; page < 4; page++) {
    const data: { search: PaginatedConnection<ShopifyProductSummary> } | null = await shopifyFetch(
      SEARCH_PRODUCTS,
      { query: term, after },
      { context },
    );
    if (!data) break;
    products.push(...data.search.nodes.filter((node) => node && "handle" in node).map(toProductSummary));
    if (!data.search.pageInfo.hasNextPage) break;
    after = data.search.pageInfo.endCursor;
  }
  return products;
}

const SEARCH_FILTERS = /* GraphQL */ `
  query SearchFilters($query: String!) {
    search(query: $query, first: 1, types: [PRODUCT], unavailableProducts: LAST) {
      productFilters {
        id
        label
        type
        values {
          id
          label
          count
          input
        }
      }
    }
  }
`;

/** Storefront filters (Search & Discovery) of a search, for the filter bar of /search. */
export async function searchFilters(query: string, ctx?: ShopContext): Promise<ProductFilterGroup[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(TAGS.products);
  const context = ctx ?? (await pageShopContext());

  const term = query.trim();
  if (!term) return [];
  const data = await shopifyFetch<{ search: { productFilters: ProductFilterGroup[] } }>(SEARCH_FILTERS, { query: term }, { context });
  return data?.search.productFilters ?? [];
}

// ---------- Products by handle (wishlist) ----------

/** A product for the wishlist grid, plus the variant to add straight to the cart when it has only one. */
export type WishlistProduct = { product: ProductSummary; singleVariantId: string | null };

/**
 * Fresh data (price, availability) for a list of product handles, in one request with an alias
 * per handle. Handles that no longer exist come back in `missing`.
 */
export async function getProductsByHandle(
  handles: string[],
  ctx?: ShopContext,
): Promise<{ products: WishlistProduct[]; missing: string[] }> {
  "use cache";
  cacheLife("minutes");
  cacheTag(TAGS.products);
  const context = ctx ?? (await pageShopContext());

  const list = [...new Set(handles)].filter((h) => /^[a-z0-9-]+$/.test(h)).slice(0, 50);
  if (!list.length) return { products: [], missing: [] };
  const declarations = list.map((_, i) => `$h${i}: String!`).join(", ");
  const fields = list.map((_, i) => `p${i}: product(handle: $h${i}) { ...ProductSummaryFields }`).join("\n");
  const query = withFragments(`query GetProductsByHandle(${declarations}) {\n${fields}\n}`, [PRODUCT_SUMMARY]);
  const variables = Object.fromEntries(list.map((handle, i) => [`h${i}`, handle]));

  const data = await shopifyFetch<Record<string, ShopifyProductSummary | null>>(query, variables, { context });
  const products: WishlistProduct[] = [];
  const missing: string[] = [];
  list.forEach((handle, i) => {
    const node = data?.[`p${i}`];
    if (!node) {
      // Without Shopify (no data at all) nothing is "missing": keep the saved list.
      if (data) missing.push(handle);
      return;
    }
    const variants = node.variants.nodes;
    products.push({ product: toProductSummary(node), singleVariantId: variants.length === 1 ? variants[0].id : null });
  });
  return { products, missing };
}
