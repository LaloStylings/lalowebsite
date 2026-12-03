import type { Money } from "./types";

const formatters = new Map<string, Intl.NumberFormat>();

function formatter(currency: string, decimals: 0 | 2) {
  const key = `${currency}:${decimals}`;
  let f = formatters.get(key);
  if (!f) {
    f = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    formatters.set(key, f);
  }
  return f;
}

/**
 * Formats a price in USD (or the given Money's currency) for display.
 * Whole amounts drop the decimals: 2775.00 -> "$2,775"; 2775.5 -> "$2,775.50".
 */
export function formatPrice(price: Money | string | number, currency = "USD"): string {
  const amount = typeof price === "object" ? Number(price.amount) : Number(price);
  const code = typeof price === "object" ? price.currencyCode : currency;
  if (!Number.isFinite(amount)) return "";
  return formatter(code, Number.isInteger(amount) ? 0 : 2).format(amount);
}
