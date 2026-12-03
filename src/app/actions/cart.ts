"use server";

import { cookies, headers } from "next/headers";
import { isShopifyConfigured } from "@/lib/shopify";
import { addCartLines, createCart, getCart, removeCartLines, updateCartLines } from "@/lib/shopify/cart";
import type { Cart } from "@/lib/shopify/types";

const CART_COOKIE = "cartId";

export type CartResult = { cart: Cart | null; error?: string };

async function buyerIp(): Promise<string | null> {
  const list = await headers();
  return list.get("x-forwarded-for")?.split(",")[0]?.trim() || list.get("x-real-ip") || null;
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
  if (!isShopifyConfigured()) return { cart: null, error: "The cart is not available right now." };
  try {
    return { cart: await action() };
  } catch (error) {
    console.error(`[cart] ${label} failed:`, error);
    return { cart: null, error: "Something went wrong. Please try again." };
  }
}

/** Reads the current cart from the cookie. A cart that no longer exists is forgotten. */
export async function readCart(): Promise<CartResult> {
  const cartId = (await cookies()).get(CART_COOKIE)?.value;
  if (!cartId) return { cart: null };
  return run("read", async () => {
    const cart = await getCart(cartId, await buyerIp());
    if (!cart) (await cookies()).delete(CART_COOKIE);
    return cart;
  });
}

export async function addToCart(merchandiseId: string, quantity = 1): Promise<CartResult> {
  if (!merchandiseId || quantity < 1) return { cart: null, error: "Please choose an option." };
  return run("add", async () => {
    const ip = await buyerIp();
    const cartId = (await cookies()).get(CART_COOKIE)?.value;
    const existing = cartId ? await addCartLines(cartId, [{ merchandiseId, quantity }], ip).catch(() => null) : null;
    if (existing) return existing;
    const cart = await createCart([{ merchandiseId, quantity }], ip);
    if (cart) await saveCartId(cart.id);
    return cart;
  });
}

export async function updateCartLine(lineId: string, quantity: number): Promise<CartResult> {
  const cartId = (await cookies()).get(CART_COOKIE)?.value;
  if (!cartId) return { cart: null, error: "Your cart has expired. Please add the piece again." };
  return run("update", async () =>
    quantity < 1
      ? removeCartLines(cartId, [lineId], await buyerIp())
      : updateCartLines(cartId, [{ id: lineId, quantity }], await buyerIp()),
  );
}

export async function removeCartLine(lineId: string): Promise<CartResult> {
  const cartId = (await cookies()).get(CART_COOKIE)?.value;
  if (!cartId) return { cart: null, error: "Your cart has expired." };
  return run("remove", async () => removeCartLines(cartId, [lineId], await buyerIp()));
}
