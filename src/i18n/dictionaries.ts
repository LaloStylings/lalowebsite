import { lang } from "next/root-params";
import { hasLocale, localizePath, type Locale } from "./config";
import { en, type Dictionary } from "./en";
import { es } from "./es";

const dictionaries: Record<Locale, Dictionary> = { en, es };

/** Sections of the dictionary that Client Components use (sent once per page, not the long page texts). */
const clientSections = ["common", "nav", "header", "search", "cart", "listing", "product", "forms", "quote", "error", "welcome", "menu", "wishlist", "card", "concierge"] as const;
export type ClientDictionary = Pick<Dictionary, (typeof clientSections)[number]>;

export const dictionaryFor = (locale: Locale): Dictionary => dictionaries[locale];

export function clientDictionary(locale: Locale): ClientDictionary {
  const dict = dictionaries[locale];
  return Object.fromEntries(clientSections.map((key) => [key, dict[key]])) as ClientDictionary;
}

/** Locale of the page being rendered (root param of /[lang]/[country]). Server Components only. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  return hasLocale(value) ? value : "en";
}

/** Dictionary of the page being rendered. Server Components only. */
export async function getDictionary(): Promise<Dictionary> {
  return dictionaries[await getLocale()];
}

/** Localized href for the page being rendered ("/about" -> "/es/about" in Spanish). */
export async function href(path: string): Promise<string> {
  return localizePath(await getLocale(), path);
}
