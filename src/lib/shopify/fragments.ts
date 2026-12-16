import "server-only";
import { READY_TO_SHIP_SIZE_METAFIELD, STONE_DETAILS_METAFIELD } from "./constants";

export const IMAGE = /* GraphQL */ `
  fragment ImageFields on Image {
    url
    altText
    width
    height
  }
`;

export const MONEY = /* GraphQL */ `
  fragment MoneyFields on MoneyV2 {
    amount
    currencyCode
  }
`;

export const PRICE_RANGE = /* GraphQL */ `
  fragment PriceRangeFields on ProductPriceRange {
    minVariantPrice {
      ...MoneyFields
    }
    maxVariantPrice {
      ...MoneyFields
    }
  }
`;

/** Lightweight product for grids and carousels. */
export const PRODUCT_SUMMARY = /* GraphQL */ `
  fragment ProductSummaryFields on Product {
    id
    handle
    title
    productType
    createdAt
    tags
    availableForSale
    featuredImage {
      ...ImageFields
    }
    images(first: 10) {
      nodes {
        ...ImageFields
      }
    }
    collections(first: 10) {
      nodes {
        handle
      }
    }
    options(first: 5) {
      name
      optionValues {
        name
        firstSelectableVariant {
          id
          availableForSale
          price {
            ...MoneyFields
          }
          image {
            ...ImageFields
          }
        }
      }
    }
    priceRange {
      ...PriceRangeFields
    }
    compareAtPriceRange {
      ...PriceRangeFields
    }
    variants(first: 50) {
      nodes {
        id
      }
    }
    hoverVideo: metafield(namespace: "custom", key: "hover_video") {
      reference {
        ... on Video {
          sources {
            url
            mimeType
            width
            height
          }
          previewImage {
            url
          }
        }
      }
    }
  }
`;

/** Full product for the product page. */
export const PRODUCT = /* GraphQL */ `
  fragment ProductFields on Product {
    id
    handle
    title
    descriptionHtml
    productType
    tags
    seo {
      title
      description
    }
    availableForSale
    collections(first: 1) {
      nodes {
        handle
        title
      }
    }
    featuredImage {
      ...ImageFields
    }
    images(first: 50) {
      nodes {
        ...ImageFields
      }
    }
    options {
      id
      name
      optionValues {
        name
      }
    }
    variants(first: 100) {
      nodes {
        id
        title
        sku
        availableForSale
        price {
          ...MoneyFields
        }
        compareAtPrice {
          ...MoneyFields
        }
        selectedOptions {
          name
          value
        }
        image {
          ...ImageFields
        }
      }
    }
    priceRange {
      ...PriceRangeFields
    }
    compareAtPriceRange {
      ...PriceRangeFields
    }
    stoneDetails: metafield(namespace: "${STONE_DETAILS_METAFIELD.namespace}", key: "${STONE_DETAILS_METAFIELD.key}") {
      value
      type
    }
    readyToShipSizes: metafield(namespace: "${READY_TO_SHIP_SIZE_METAFIELD.namespace}", key: "${READY_TO_SHIP_SIZE_METAFIELD.key}") {
      value
      type
    }
  }
`;

export const COLLECTION_SUMMARY = /* GraphQL */ `
  fragment CollectionSummaryFields on Collection {
    id
    handle
    title
    description
    image {
      ...ImageFields
    }
    seo {
      title
      description
    }
    updatedAt
  }
`;

/** Cart with its lines, used by every cart query and mutation. */
export const CART = /* GraphQL */ `
  fragment CartFields on Cart {
    id
    checkoutUrl
    totalQuantity
    cost {
      subtotalAmount {
        ...MoneyFields
      }
      totalAmount {
        ...MoneyFields
      }
    }
    lines(first: 100) {
      nodes {
        id
        quantity
        attributes {
          key
          value
        }
        cost {
          amountPerQuantity {
            ...MoneyFields
          }
          totalAmount {
            ...MoneyFields
          }
        }
        ... on CartLine {
          merchandise {
            ... on ProductVariant {
              id
              title
              selectedOptions {
                name
                value
              }
              image {
                ...ImageFields
              }
              product {
                id
                handle
                title
                productType
                featuredImage {
                  ...ImageFields
                }
              }
            }
          }
        }
      }
    }
  }
`;

/** Fragments each query-level fragment depends on (in addition to itself). */
export const DEPENDENCIES: Record<string, string[]> = {
  [PRODUCT_SUMMARY]: [IMAGE, MONEY, PRICE_RANGE],
  [PRODUCT]: [IMAGE, MONEY, PRICE_RANGE],
  [COLLECTION_SUMMARY]: [IMAGE],
  [PRICE_RANGE]: [MONEY],
  [CART]: [IMAGE, MONEY],
};

/** Appends the given fragments and their dependencies to a query, each one only once. */
export function withFragments(query: string, fragments: string[]): string {
  const all = new Set<string>();
  for (const fragment of fragments) {
    all.add(fragment);
    for (const dependency of DEPENDENCIES[fragment] ?? []) all.add(dependency);
  }
  return [query, ...all].join("\n");
}
