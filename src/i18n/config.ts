/**
 * Languages and markets. Safe to import from the proxy, server and client code.
 *
 * URLs: English lives at the root ("/about"), Spanish under "/es" ("/es/about").
 * Internally the proxy rewrites every page to /[lang]/[country]/..., where country is
 * the market chosen with the currency selector (cookie), so every combination is cached apart.
 */

export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const hasLocale = (value: string | undefined | null): value is Locale => locales.includes(value as Locale);

/** Shopify LanguageCode for each locale (@inContext). */
export const shopifyLanguage: Record<Locale, string> = { en: "EN", es: "ES" };

/** BCP 47 tags for <html lang>, hreflang and Open Graph. */
export const htmlLang: Record<Locale, string> = { en: "en", es: "es" };
export const ogLocale: Record<Locale, string> = { en: "en_US", es: "es_MX" };

/** Cookies: language preference (saved, never used to redirect) and the market chosen with the currency selector. */
export const LANG_COOKIE = "ls-lang";
export const COUNTRY_COOKIE = "ls-country";
export const PREFERENCE_MAX_AGE = 60 * 60 * 24 * 365;

/** Market used when no currency was chosen (Shopify's primary market). */
export const defaultCountry = "US";

/** A country code is two letters (ISO 3166-1 alpha-2). */
export const isCountryCode = (value: string | undefined | null): value is string => Boolean(value && /^[A-Za-z]{2}$/.test(value));

/** Preferred country per currency when several countries share one (USD -> US, MXN -> MX). */
export const preferredCountryForCurrency: Record<string, string> = { USD: "US", MXN: "MX" };

/** True for links that stay on this site and are pages (not files, API routes or anchors). */
function isLocalizablePath(href: string): boolean {
  return href.startsWith("/") && !href.startsWith("//") && !href.startsWith("/api/") && !/\.[a-z0-9]+(?:[?#]|$)/i.test(href.split(/[?#]/)[0]);
}

/** Removes the "/es" prefix: "/es/about?x=1" -> "/about?x=1". */
export function stripLocale(path: string): string {
  if (path === "/es" || path.startsWith("/es/") || path.startsWith("/es?") || path.startsWith("/es#")) {
    const rest = path.slice(3);
    return rest.startsWith("/") ? rest : `/${rest}`;
  }
  return path;
}

/** The URL of a page in the given language: localizePath("es", "/about") -> "/es/about". */
export function localizePath(locale: Locale, href: string): string {
  if (!isLocalizablePath(href)) return href;
  const path = stripLocale(href);
  if (locale === defaultLocale) return path;
  if (path === "/") return "/es";
  if (path.startsWith("/?") || path.startsWith("/#")) return `/es${path.slice(1)}`;
  return `/es${path}`;
}

/**
 * Page path without language or market: "/es/about" -> "/about". Also accepts the internal
 * rewritten path ("/es/mx/about"), which usePathname() can return after the proxy rewrite.
 */
export function pagePath(pathname: string): string {
  const internal = pathname.match(/^\/(?:en|es)\/[a-z]{2}(\/.*)?$/);
  if (internal) return internal[1] || "/";
  return stripLocale(pathname);
}

/** Locale of a visible URL path ("/es/about" -> "es"). */
export const localeFromPath = (path: string): Locale => (stripLocale(path) !== path ? "es" : "en");
