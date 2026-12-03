import type { MetadataRoute } from "next";
import { availableCollections, withFallback } from "@/lib/collections";
import { getAllProducts, getCollections } from "@/lib/shopify";
import { siteUrl } from "@/lib/site";

/** Pages, collections with published products, and products. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/collections", "/custom-jewelry", "/about", "/contact", "/legals"].map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const collections = await withFallback(getCollections, [], "sitemap collections");
  const withProducts = await availableCollections(collections.map((c) => c.handle));
  const collectionUrls = collections
    .filter((c) => withProducts.has(c.handle))
    .map((c) => ({ url: `${siteUrl}/collections/${c.handle}`, lastModified: c.updatedAt, changeFrequency: "weekly" as const, priority: 0.8 }));

  const products = await withFallback(() => getAllProducts(), [], "sitemap products");
  const productUrls = products.map((p) => ({ url: `${siteUrl}/products/${p.handle}`, changeFrequency: "weekly" as const, priority: 0.9 }));

  return [...pages, ...collectionUrls, ...productUrls];
}
