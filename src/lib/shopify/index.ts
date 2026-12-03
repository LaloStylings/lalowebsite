import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { shopifyFetch } from "./client";
import { TAGS } from "./constants";
import { COLLECTION_SUMMARY, PRODUCT, PRODUCT_SUMMARY, withFragments } from "./fragments";
import type {
  Collection,
  CollectionSummary,
  Connection,
  GetCollectionOptions,
  GetProductsOptions,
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

function toProductSummary({ variants, ...product }: ShopifyProductSummary): ProductSummary {
  return { ...product, variantCount: variants.nodes.length };
}

function toProduct(product: ShopifyProduct): Product {
  return {
    ...product,
    images: product.images.nodes,
    options: product.options.map((o) => ({ id: o.id, name: o.name, values: o.optionValues.map((v) => v.name) })),
    variants: product.variants.nodes,
  };
}

const EMPTY_PAGE: PageInfo = { hasNextPage: false, endCursor: null };

// ---------- Collections ----------

const GET_COLLECTION = withFragments(
  /* GraphQL */ `
    query GetCollection(
      $handle: String!
      $first: Int!
      $after: String
      $sortKey: ProductCollectionSortKeys
      $reverse: Boolean
    ) {
      collection(handle: $handle) {
        ...CollectionSummaryFields
        products(first: $first, after: $after, sortKey: $sortKey, reverse: $reverse) {
          nodes {
            ...ProductSummaryFields
          }
          pageInfo {
            hasNextPage
            endCursor
          }
        }
      }
    }
  `,
  [COLLECTION_SUMMARY, PRODUCT_SUMMARY],
);

/** A collection with its products, paginated with `first` / `after`. Null if it does not exist. */
export async function getCollection(
  handle: string,
  { sortKey = "COLLECTION_DEFAULT", reverse = false, first = 24, after = null }: GetCollectionOptions = {},
): Promise<Collection | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.collections, TAGS.products);

  const data = await shopifyFetch<{ collection: ShopifyCollection | null }>(GET_COLLECTION, {
    handle,
    first,
    after,
    sortKey,
    reverse,
  });
  if (!data?.collection) return null;

  const { products, ...collection } = data.collection;
  return {
    ...collection,
    products: products.nodes.map(toProductSummary),
    pageInfo: products.pageInfo ?? EMPTY_PAGE,
  };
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
        pageInfo {
          hasNextPage
          endCursor
        }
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
