"use server";

import { cookies, headers } from "next/headers";
import { COUNTRY_COOKIE, hasLocale, type Locale } from "@/i18n/config";
import { isShopifyConfigured, shopContext, type ShopContext } from "@/lib/shopify";
import { addCartLines, createCart, getCart, removeCartLines, updateCartLines } from "@/lib/shopify/cart";
import type { Cart, CartLineAttribute } from "@/lib/shopify/types";

const CART_COOKIE = "cartId";

/** Error codes; the client shows them in the visitor's language (dictionary "cart.errors"). */
export type CartError = "unavailable" | "generic" | "chooseOption" | "expired";
export type CartResult = { cart: Cart | null; error?: CartError };

async function buyerIp(): Promise<string | null> {
  const list = await headers();
  return list.get("x-forwarded-for")?.split(",")[0]?.trim() || list.get("x-real-ip") || null;
}

/** Market from the currency selector cookie and language of the page that called the action. */
async function context(locale: string): Promise<ShopContext> {
  const country = (await cookies()).get(COUNTRY_COOKIE)?.value;
  return shopContext(hasLocale(locale) ? (locale as Locale) : "en", country);
}

async function saveCartId(cartId: string) {
  (await cookies()).set(CART_COOKIE, cartId, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

async function run(label: string, action: () => Promise<Cart | null>): Promise<CartResult> {
  if (!isShopifyConfigured()) return { cart: null, error: "unavailable" };
  try {
    return { cart: await action() };
  } catch (error) {
    console.error(`[cart] ${label} failed:`, error);
    return { cart: null, error: "generic" };
  }
}

/** Reads the current cart from the cookie. A cart that no longer exists is forgotten. */
export async function readCart(locale: string): Promise<CartResult> {
  const cartId = (await cookies()).get(CART_COOKIE)?.value;
  if (!cartId) return { cart: null };
  return run("read", async () => {
    const cart = await getCart(cartId, await context(locale), await buyerIp());
    if (!cart) (await cookies()).delete(CART_COOKIE);
    return cart;
  });
}

/** Line attributes from the client: only non-empty string pairs, at most 10. */
const cleanAttributes = (attributes: CartLineAttribute[] | undefined): CartLineAttribute[] =>
  (Array.isArray(attributes) ? attributes : [])
    .filter((a) => typeof a?.key === "string" && typeof a.value === "string" && a.key.trim() && a.value.trim())
    .slice(0, 10)
    .map((a) => ({ key: a.key.trim().slice(0, 100), value: a.value.trim().slice(0, 255) }));

/** Adds a variant. Lines with different attributes (e.g. two ring sizes) stay as separate lines. */
export async function addToCart(locale: string, merchandiseId: string, quantity = 1, attributes?: CartLineAttribute[]): Promise<CartResult> {
  if (!merchandiseId || quantity < 1) return { cart: null, error: "chooseOption" };
  const line = { merchandiseId, quantity, attributes: cleanAttributes(attributes) };
  return run("add", async () => {
    const ip = await buyerIp();
    const ctx = await context(locale);
    const cartId = (await cookies()).get(CART_COOKIE)?.value;
    const existing = cartId ? await addCartLines(cartId, [line], ctx, ip).catch(() => null) : null;
    if (existing) return existing;
    const cart = await createCart([line], ctx, ip);
    if (cart) await saveCartId(cart.id);
    return cart;
  });
}

export async function updateCartLine(locale: string, lineId: string, quantity: number): Promise<CartResult> {
  const cartId = (await cookies()).get(CART_COOKIE)?.value;
  if (!cartId) return { cart: null, error: "expired" };
  return run("update", async () =>
    quantity < 1
      ? removeCartLines(cartId, [lineId], await context(locale), await buyerIp())
      : updateCartLines(cartId, [{ id: lineId, quantity }], await context(locale), await buyerIp()),
  );
}

export async function removeCartLine(locale: string, lineId: string): Promise<CartResult> {
  const cartId = (await cookies()).get(CART_COOKIE)?.value;
  if (!cartId) return { cart: null, error: "expired" };
  return run("remove", async () => removeCartLines(cartId, [lineId], await context(locale), await buyerIp()));
}
