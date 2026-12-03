import "server-only";
import { shopifyFetch, ShopifyError } from "./client";
import { CART, withFragments } from "./fragments";
import type { Cart, ShopifyCart } from "./types";

/*
 * Storefront Cart API. Never cached: every call reads or changes one buyer's cart.
 * Mutations send the buyer's IP (Shopify-Storefront-Buyer-IP), as Shopify requires
 * for server-side requests made with the private token on behalf of a buyer.
 */

type UserError = { field: string[] | null; message: string; code: string | null };

function toCart(cart: ShopifyCart): Cart {
  return { ...cart, lines: cart.lines.nodes };
}

function buyerHeaders(buyerIp?: string | null): Record<string, string> {
  return buyerIp ? { "Shopify-Storefront-Buyer-IP": buyerIp } : {};
}

function check(payload: { cart: ShopifyCart | null; userErrors: UserError[] }, operation: string): Cart | null {
  if (payload.userErrors.length) {
    throw new ShopifyError(`[shopify] ${operation}: ${payload.userErrors.map((e) => e.message).join("; ")}`, {
      operation,
      errors: payload.userErrors,
    });
  }
  return payload.cart ? toCart(payload.cart) : null;
}

const GET_CART = withFragments(
  /* GraphQL */ `
    query GetCart($cartId: ID!) {
      cart(id: $cartId) {
        ...CartFields
      }
    }
  `,
  [CART],
);

/** The cart, or null if it does not exist anymore (e.g. it was completed at checkout). */
export async function getCart(cartId: string, buyerIp?: string | null): Promise<Cart | null> {
  const data = await shopifyFetch<{ cart: ShopifyCart | null }>(GET_CART, { cartId }, { headers: buyerHeaders(buyerIp) });
  return data?.cart ? toCart(data.cart) : null;
}

const CART_CREATE = withFragments(
  /* GraphQL */ `
    mutation CartCreate($lines: [CartLineInput!]) {
      cartCreate(input: { lines: $lines }) {
        cart {
          ...CartFields
        }
        userErrors {
          field
          message
          code
        }
      }
    }
  `,
  [CART],
);

export async function createCart(lines: { merchandiseId: string; quantity: number }[], buyerIp?: string | null) {
  const data = await shopifyFetch<{ cartCreate: { cart: ShopifyCart | null; userErrors: UserError[] } }>(
    CART_CREATE,
    { lines },
    { headers: buyerHeaders(buyerIp) },
  );
  return data ? check(data.cartCreate, "cartCreate") : null;
}

const CART_LINES_ADD = withFragments(
  /* GraphQL */ `
    mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
      cartLinesAdd(cartId: $cartId, lines: $lines) {
        cart {
          ...CartFields
        }
        userErrors {
          field
          message
          code
        }
      }
    }
  `,
  [CART],
);

export async function addCartLines(cartId: string, lines: { merchandiseId: string; quantity: number }[], buyerIp?: string | null) {
  const data = await shopifyFetch<{ cartLinesAdd: { cart: ShopifyCart | null; userErrors: UserError[] } }>(
    CART_LINES_ADD,
    { cartId, lines },
    { headers: buyerHeaders(buyerIp) },
  );
  return data ? check(data.cartLinesAdd, "cartLinesAdd") : null;
}

const CART_LINES_UPDATE = withFragments(
  /* GraphQL */ `
    mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
      cartLinesUpdate(cartId: $cartId, lines: $lines) {
        cart {
          ...CartFields
        }
        userErrors {
          field
          message
          code
        }
      }
    }
  `,
  [CART],
);

export async function updateCartLines(cartId: string, lines: { id: string; quantity: number }[], buyerIp?: string | null) {
  const data = await shopifyFetch<{ cartLinesUpdate: { cart: ShopifyCart | null; userErrors: UserError[] } }>(
    CART_LINES_UPDATE,
    { cartId, lines },
    { headers: buyerHeaders(buyerIp) },
  );
  return data ? check(data.cartLinesUpdate, "cartLinesUpdate") : null;
}

const CART_LINES_REMOVE = withFragments(
  /* GraphQL */ `
    mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
      cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
        cart {
          ...CartFields
        }
        userErrors {
          field
          message
          code
        }
      }
    }
  `,
  [CART],
);

export async function removeCartLines(cartId: string, lineIds: string[], buyerIp?: string | null) {
  const data = await shopifyFetch<{ cartLinesRemove: { cart: ShopifyCart | null; userErrors: UserError[] } }>(
    CART_LINES_REMOVE,
    { cartId, lineIds },
    { headers: buyerHeaders(buyerIp) },
  );
  return data ? check(data.cartLinesRemove, "cartLinesRemove") : null;
}
