import type { Metadata } from "next";
import { localizePath, locales, type Locale } from "./config";

/** Canonical URL of a page in the given language plus hreflang links (en, es, x-default = English). */
export function alternates(locale: Locale, path: string): NonNullable<Metadata["alternates"]> {
  return {
    canonical: localizePath(locale, path),
    languages: {
      ...Object.fromEntries(locales.map((l) => [l, localizePath(l, path)])),
      "x-default": localizePath("en", path),
    },
  };
}
