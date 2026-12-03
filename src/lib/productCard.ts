import { collectionName } from "@/i18n/collections";
import type { Dictionary } from "@/i18n/en";
import { productFacetValues } from "@/lib/facets";
import { collectionHandles as h } from "@/lib/site";
import type { Image, Money, OptionVariant, ProductSummary } from "@/lib/shopify/types";

/** Metal tones with their own swatch gradient. */
export type MetalTone = "yellow" | "white" | "platinum" | "rose";

/** One swatch of a product card: the values of one metal color (14k and 18k together). */
export type MetalGroup = {
  key: string;
  tone: MetalTone;
  /** Dictionary name of the tone, or the Shopify value when the tone is not recognized. */
  label: string;
  /** Variant the card shows and links to: the cheapest available one of the group. */
  variant: OptionVariant;
  min: Money;
  max: Money;
  /** Photo of the variant, only when it has its own (not the product's main photo). */
  image: Image | null;
};

/** Tone of a "Material" value, in English or Spanish ("Yellow Gold 14k", "Oro blanco 18k"). */
function toneOf(value: string): MetalTone | null {
  const v = value.toLowerCase();
  if (/rose|pink|rosa/.test(v)) return "rose";
  if (/yellow|amarillo/.test(v)) return "yellow";
  if (/platinum|platino/.test(v)) return "platinum";
  if (/white|blanco|silver|plata/.test(v)) return "white";
  return null;
}

/**
 * Metal swatches of a product, one per color, in the order of the "Material" option. Values whose
 * color is not recognized get their own swatch (silver tone) with the Shopify value as name.
 */
export function metalGroups(product: ProductSummary, names: Dictionary["card"]["metalNames"]): MetalGroup[] {
  const groups = new Map<string, { tone: MetalTone; label: string; variants: OptionVariant[] }>();
  for (const { value, variant } of product.materials) {
    if (!variant) continue;
    const tone = toneOf(value);
    const key = tone ?? value;
    const group = groups.get(key) ?? { tone: tone ?? "white", label: tone ? names[tone] : value, variants: [] };
    group.variants.push(variant);
    groups.set(key, group);
  }
  const featured = product.featuredImage?.url;
  return [...groups].map(([key, { tone, label, variants }]) => {
    const byPrice = [...variants].sort((a, b) => Number(a.price.amount) - Number(b.price.amount));
    const variant = byPrice.find((v) => v.availableForSale) ?? byPrice[0];
    const image = variants.map((v) => v.image).find((img) => img && img.url !== featured) ?? null;
    return { key, tone, label, variant, min: byPrice[0].price, max: byPrice[byPrice.length - 1].price, image };
  });
}

/** Category collections, from the most specific to the most general (New Arrivals last). */
const categories = [h.statementRings, h.bands, h.traditional, h.newArrivals];

/**
 * Eyebrow of a product card: the brand collection from the "Collection: X" tag (Ristic, Hearts
 * Crossing), otherwise its main category collection with the site's name for it.
 */
export function cardEyebrow(product: ProductSummary, nav: Dictionary["nav"]): string | null {
  const tag = product.tags.find((t) => t.toLowerCase().startsWith("collection:"));
  const brand = tag?.slice("collection:".length).trim();
  if (brand) return brand;
  const category = categories.find((handle) => product.collections.includes(handle));
  return category ? collectionName(category, category, nav) : null;
}

/** Short description: gemstone and cut from the tags ("Emerald, Round Cut"), or the product type. */
export function cardDescription(product: ProductSummary): string | null {
  const parts = [productFacetValues(product, "gem")[0], productFacetValues(product, "shape")[0]].filter(Boolean);
  return parts.length ? parts.join(", ") : product.productType || null;
}

/** Numeric id of a Shopify variant, for "?variant=" in product links. */
export const variantParam = (id: string) => id.split("/").pop() ?? id;
