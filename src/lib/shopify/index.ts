import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { shopifyFetch } from "./client";
import { TAGS } from "./constants";
import { COLLECTION_SUMMARY, PRODUCT, PRODUCT_SUMMARY, withFragments } from "./fragments";
import type {
  Collection,
  CollectionProductSortKey,
  Installments,
  ProductSortKey,
  CollectionSummary,
  Connection,
  GetCollectionOptions,
  GetProductsOptions,
  GetProductsPageOptions,
  PaginatedConnection,
  ProductsPage,
  PageInfo,
  Product,
  ProductSummary,
  ShopifyCollection,
  ShopifyCollectionSummary,
  ShopifyProduct,
  ShopifyProductSummary,
} from "./types";

export { isShopifyConfigured, ShopifyError } from "./client";
export { SHOPIFY_API_VERSION, TAGS } from "./constants";
export { formatPrice } from "./format";
export type * from "./types";

/*
 * Every function caches its result with Next's "use cache":
 * revalidated in the background after 1 hour (cacheLife "hours") and tagged
 * per resource so it can be purged on demand with revalidateTag().
 * Without credentials they return null / [] and never throw.
 */

// ---------- Normalizers ----------

function toProductSummary({ variants, images, options, ...product }: ShopifyProductSummary): ProductSummary {
  return {
    ...product,
    variantCount: variants.nodes.length,
    hoverImage: images.nodes[1] ?? null,
    options: Object.fromEntries(options.map((o) => [o.name, o.optionValues.map((v) => v.name)])),
  };
}

function toProduct({ collections, ...product }: ShopifyProduct): Product {
  return {
    ...product,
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
): Promise<Collection | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.collections, TAGS.products);

  const page = before ? { last: first, before } : { first, after };
  const data = await shopifyFetch<{ collection: ShopifyCollection | null }>(GET_COLLECTION, {
    handle,
    ...page,
    sortKey,
    reverse,
    filters: parseFilters(filters),
  });
  if (!data?.collection) return null;

  const { products, ...collection } = data.collection;
  return {
    ...collection,
    products: products.nodes.map(toProductSummary),
    pageInfo: products.pageInfo ?? EMPTY_PAGE,
    filters: products.filters ?? [],
  };
}

/**
 * Which of the given collection handles exist and have at least one published product.
 * Used to hide menu items, tiles and sections for empty collections.
 */
export async function getCollectionsWithProducts(handles: string[]): Promise<Set<string>> {
  const results = await Promise.all(handles.map((handle) => getCollection(handle, { first: 1 })));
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
export async function getCollections(): Promise<CollectionSummary[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.collections);

  const data = await shopifyFetch<{ collections: Connection<ShopifyCollectionSummary> }>(GET_COLLECTIONS, {
    first: 100,
  });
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
export async function countCollectionProducts(handle: string): Promise<number> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.collections, TAGS.products);

  let count = 0;
  let after: string | null = null;
  for (let page = 0; page < 4; page++) {
    const data: {
      collection: { products: Connection<{ id: string }> & { pageInfo: PageInfo } } | null;
    } | null = await shopifyFetch(COUNT_COLLECTION_PRODUCTS, { handle, after });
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
export async function getProduct(handle: string): Promise<Product | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.products, TAGS.product(handle));

  const data = await shopifyFetch<{ product: ShopifyProduct | null }>(GET_PRODUCT, { handle });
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
}: GetProductsOptions = {}): Promise<ProductSummary[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.products);

  const data = await shopifyFetch<{ products: Connection<ShopifyProductSummary> }>(GET_PRODUCTS, {
    first,
    query: query ?? null,
    sortKey,
    reverse,
  });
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
}: GetProductsPageOptions = {}): Promise<ProductsPage> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.products);

  const page = before ? { last: first, before } : { first, after };
  const data = await shopifyFetch<{ products: PaginatedConnection<ShopifyProductSummary> }>(GET_PRODUCTS_PAGE, {
    ...page,
    query: query ?? null,
    sortKey,
    reverse,
  });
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
export async function getRelatedProducts(handle: string, first = 8): Promise<ProductSummary[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.products, TAGS.collections, TAGS.product(handle));

  const data = await shopifyFetch<{
    product: { id: string; collections: Connection<{ products: Connection<ShopifyProductSummary> }> } | null;
  }>(GET_RELATED_PRODUCTS, { handle, first: first + 1 });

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

/**
 * A collection with all its products (up to 1,000), in the given order.
 * Listings filter and paginate this list in memory: the catalog is small and
 * filters by tag ("Gemstone: X") and option (Material) need every product.
 */
export async function getCollectionProducts(
  handle: string,
  sortKey: CollectionProductSortKey = "COLLECTION_DEFAULT",
  reverse = false,
): Promise<{ collection: CollectionSummary; products: ProductSummary[] } | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.collections, TAGS.products);

  let collection: CollectionSummary | null = null;
  const products: ProductSummary[] = [];
  let after: string | null = null;
  for (let page = 0; page < 4; page++) {
    const data: { collection: ShopifyCollection | null } | null = await shopifyFetch(GET_COLLECTION_PRODUCTS, {
      handle,
      after,
      sortKey,
      reverse,
    });
    if (!data?.collection) break;
    const { products: connection, ...summary }: ShopifyCollection = data.collection;
    collection = summary;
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
export async function getAllProducts(sortKey: ProductSortKey = "CREATED_AT", reverse = true): Promise<ProductSummary[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.products);

  const products: ProductSummary[] = [];
  let after: string | null = null;
  for (let page = 0; page < 4; page++) {
    const data: { products: PaginatedConnection<ShopifyProductSummary> } | null = await shopifyFetch(GET_ALL_PRODUCTS, {
      after,
      sortKey,
      reverse,
    });
    if (!data) break;
    products.push(...data.products.nodes.map(toProductSummary));
    if (!data.products.pageInfo.hasNextPage) break;
    after = data.products.pageInfo.endCursor;
  }
  return products;
}

/** The most recently added product of a collection (for the mega menu), or null. */
export async function getLatestProduct(handle: string): Promise<ProductSummary | null> {
  const collection = await getCollection(handle, { first: 1, sortKey: "CREATED", reverse: true });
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
export async function getInstallments(handle: string): Promise<Record<string, Installments>> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.products, TAGS.product(handle));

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
    }>(GET_INSTALLMENTS, { handle });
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
