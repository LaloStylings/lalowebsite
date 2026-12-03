import { country, lang } from "next/root-params";
import { defaultCountry, hasLocale, isCountryCode, shopifyLanguage, type Locale } from "@/i18n/config";

/** Market and language sent to Shopify with @inContext (prices, currency, translations). */
export type ShopContext = { country: string; language: string };

/** Builds the context from a locale and a country code. */
export function shopContext(locale: Locale, countryCode?: string | null): ShopContext {
  return {
    country: (isCountryCode(countryCode) ? countryCode : defaultCountry).toUpperCase(),
    language: shopifyLanguage[locale],
  };
}

/**
 * Context of the page being rendered, from the /[lang]/[country] root params.
 * Only for Server Components (not route handlers or server actions): those pass a context explicitly.
 * Inside "use cache" the root params read here become part of the cache key.
 */
export async function pageShopContext(): Promise<ShopContext> {
  const [l, c] = await Promise.all([lang(), country()]);
  return shopContext(hasLocale(l) ? l : "en", c);
}
