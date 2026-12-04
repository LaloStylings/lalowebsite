import type { MetadataRoute } from "next";
import { defaultCountry, localizePath, locales } from "@/i18n/config";
import { availableCollections, withFallback } from "@/lib/collections";
import { giftsSeasonOpen } from "@/lib/season";
import { getAllProducts, getCollections, shopContext } from "@/lib/shopify";
import { siteUrl } from "@/lib/site";

type Entry = Omit<MetadataRoute.Sitemap[number], "url" | "alternates">;

/** One entry per page and language, each listing both versions (hreflang en, es and x-default). */
function localized(path: string, entry: Entry): MetadataRoute.Sitemap {
  const languages = {
    ...Object.fromEntries(locales.map((l) => [l, `${siteUrl}${localizePath(l, path)}`])),
    "x-default": `${siteUrl}${localizePath("en", path)}`,
  };
  return locales.map((l) => ({ url: `${siteUrl}${localizePath(l, path)}`, ...entry, alternates: { languages } }));
}

/** Pages, collections with published products, and products, in English and Spanish. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Handles are the same in every language and market: read them once in the default context.
  const ctx = shopContext("en", defaultCountry);

  // /gifts only during the Christmas season (out of season it redirects to /collections).
  const giftsPage = (await giftsSeasonOpen()) ? ["/gifts"] : [];
  const pages = ["/", "/collections", ...giftsPage, "/custom-jewelry", "/about", "/contact", "/legals"].flatMap((path) =>
    localized(path, { changeFrequency: "weekly", priority: path === "/" ? 1 : 0.7 }),
  );

  const collections = await withFallback(() => getCollections(ctx), [], "sitemap collections");
  const withProducts = await availableCollections(
    collections.map((c) => c.handle),
    ctx,
  );
  const collectionUrls = collections
    .filter((c) => withProducts.has(c.handle))
    .flatMap((c) => localized(`/collections/${c.handle}`, { lastModified: c.updatedAt, changeFrequency: "weekly", priority: 0.8 }));

  const products = await withFallback(() => getAllProducts("CREATED_AT", true, ctx), [], "sitemap products");
  const productUrls = products.flatMap((p) => localized(`/products/${p.handle}`, { changeFrequency: "weekly", priority: 0.9 }));

  return [...pages, ...collectionUrls, ...productUrls];
}
