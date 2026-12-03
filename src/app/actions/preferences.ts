"use server";

import { cookies, headers } from "next/headers";
import { COUNTRY_COOKIE, PREFERENCE_MAX_AGE } from "@/i18n/config";
import { getCurrencies, isShopifyConfigured, shopContext } from "@/lib/shopify";
import { updateCartCountry } from "@/lib/shopify/cart";

/**
 * Currency selector: saves the market's country in a cookie (the proxy then serves pages
 * priced in that market) and moves an existing cart to the same market, so checkout charges
 * in the currency shown. Only countries Shopify returns in `localization` are accepted.
 */
export async function setMarketCountry(country: string): Promise<{ ok: boolean }> {
  const currencies = await getCurrencies().catch(() => []);
  const match = currencies.find((c) => c.country === country.toUpperCase());
  if (!match) return { ok: false };

  const store = await cookies();
  store.set(COUNTRY_COOKIE, match.country, { path: "/", sameSite: "lax", maxAge: PREFERENCE_MAX_AGE });

  const cartId = store.get("cartId")?.value;
  if (cartId && isShopifyConfigured()) {
    const list = await headers();
    const ip = list.get("x-forwarded-for")?.split(",")[0]?.trim() || list.get("x-real-ip") || null;
    await updateCartCountry(cartId, shopContext("en", match.country), ip).catch((error) => {
      console.error("[cart] market update failed:", error);
    });
  }
  return { ok: true };
}
