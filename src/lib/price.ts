import { fmt } from "@/i18n/format";
import { formatPrice } from "@/lib/shopify/format";
import type { PriceRange } from "@/lib/shopify/types";

/** "$2,775", or "From $2,450" (template from the dictionary) when variants have different prices. */
export function priceFrom(product: { priceRange: PriceRange }, fromTemplate: string): string {
  const { minVariantPrice: min, maxVariantPrice: max } = product.priceRange;
  return Number(min.amount) === Number(max.amount) ? formatPrice(min) : fmt(fromTemplate, { price: formatPrice(min) });
}
