import type { Cart, CartLine } from "@/lib/shopify/types";

/** Pushes an event to Google Tag Manager's dataLayer (browser only). */
export function pushEvent(event: string, data: Record<string, unknown> = {}) {
  const w = window as Window & { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...data });
}

/** Numeric part of a Shopify id: "gid://shopify/ProductVariant/123" -> "123". */
export const numericId = (gid: string) => gid.split("/").pop() ?? gid;

/** GA4 ecommerce item. */
export type AnalyticsItem = {
  item_id: string;
  item_group_id: string;
  item_name: string;
  item_variant: string;
  item_brand: "Lalo Stylings";
  item_category: string;
  price: number;
  quantity: number;
};

/** GA4 item from Shopify data (variant and product ids as gids, price as Shopify's decimal string). */
export function analyticsItem(item: {
  variantId: string;
  productId: string;
  title: string;
  variantTitle: string;
  productType: string;
  price: string;
  quantity: number;
}): AnalyticsItem {
  return {
    item_id: numericId(item.variantId),
    item_group_id: numericId(item.productId),
    item_name: item.title,
    item_variant: item.variantTitle,
    item_brand: "Lalo Stylings",
    item_category: item.productType,
    price: Number(item.price),
    quantity: item.quantity,
  };
}

/** GA4 ecommerce event: clears the previous ecommerce object first, as GA4 recommends for GTM. */
export function pushEcommerceEvent(event: string, ecommerce: { currency: string; value: number; items: AnalyticsItem[] }) {
  const w = window as Window & { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ ecommerce: null });
  pushEvent(event, { ecommerce: { ...ecommerce, value: Math.round(ecommerce.value * 100) / 100 } });
}

/** GA4 item for a cart line (unit price, line quantity). */
export const cartLineItem = (line: CartLine, quantity = line.quantity) =>
  analyticsItem({
    variantId: line.merchandise.id,
    productId: line.merchandise.product.id,
    title: line.merchandise.product.title,
    variantTitle: line.merchandise.title,
    productType: line.merchandise.product.productType,
    price: line.cost.amountPerQuantity.amount,
    quantity,
  });

/** view_cart / begin_checkout: every line, value = subtotal. */
export function pushCartEvent(event: "view_cart" | "begin_checkout", cart: Cart) {
  pushEcommerceEvent(event, {
    currency: cart.cost.subtotalAmount.currencyCode,
    value: Number(cart.cost.subtotalAmount.amount),
    items: cart.lines.map((line) => cartLineItem(line)),
  });
}
