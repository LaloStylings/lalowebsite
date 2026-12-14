"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { addToCart, readCart, removeCartLine, updateCartLine, type CartError, type CartResult } from "@/app/actions/cart";
import { useI18n } from "@/i18n/client";
import { cartLineItem, pushEcommerceEvent } from "@/lib/analytics";
import { RING_SIZE_ATTRIBUTE } from "@/lib/ringSize";
import type { Cart, CartLineAttribute } from "@/lib/shopify/types";
import { WishlistNotice } from "@/components/wishlist/WishlistNotice";
import { CartDrawer } from "./CartDrawer";

type CartContextValue = {
  cart: Cart | null;
  /** Items in the cart (sum of quantities). */
  count: number;
  /** True until the first read finishes. */
  loading: boolean;
  /** Line ids with a pending change. */
  pendingLines: Set<string>;
  /** Error code, shown with the dictionary's "cart.errors". */
  error: CartError | null;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  /** Adds a variant (with optional line attributes, e.g. the ring size) and opens the drawer. Resolves to an error code, or null on success. */
  add: (variantId: string, quantity?: number, attributes?: CartLineAttribute[]) => Promise<CartError | null>;
  setQuantity: (lineId: string, quantity: number) => Promise<void>;
  remove: (lineId: string) => Promise<void>;
};

const CartContext = createContext<CartContextValue | null>(null);

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside <CartProvider>");
  return value;
}

/** Recomputes quantities after an optimistic line change (prices are confirmed by the server response). */
function withLineQuantity(cart: Cart, lineId: string, quantity: number): Cart {
  const lines = cart.lines
    .map((line) => (line.id === lineId ? { ...line, quantity } : line))
    .filter((line) => line.quantity > 0);
  return { ...cart, lines, totalQuantity: lines.reduce((sum, line) => sum + line.quantity, 0) };
}

/** Same attributes, in any order. */
const sameAttributes = (a: CartLineAttribute[], b: CartLineAttribute[]) =>
  a.length === b.length && a.every((x) => b.some((y) => y.key === x.key && y.value === x.value));

/** Cart state for the whole site (Shopify Cart API through server actions) and the cart drawer. */
export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [pendingLines, setPendingLines] = useState<Set<string>>(new Set());
  const [error, setError] = useState<CartError | null>(null);
  const { locale } = useI18n();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    let active = true;
    readCart(locale)
      .then((result) => {
        if (!active) return;
        setCart(result.cart);
        if (result.error) setError(result.error);
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [locale]);

  const markPending = (lineId: string, pending: boolean) =>
    setPendingLines((current) => {
      const next = new Set(current);
      if (pending) next.add(lineId);
      else next.delete(lineId);
      return next;
    });

  /** Applies an optimistic change, runs the action, then keeps the server cart or rolls back. */
  const mutateLine = useCallback(
    async (lineId: string, optimistic: (cart: Cart) => Cart, action: () => Promise<CartResult>) => {
      const previous = cart;
      if (previous) setCart(optimistic(previous));
      setError(null);
      markPending(lineId, true);
      const result = await action();
      markPending(lineId, false);
      if (result.error) {
        setCart(previous);
        setError(result.error);
      } else {
        setCart(result.cart);
      }
    },
    [cart],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      count: cart?.totalQuantity ?? 0,
      loading,
      pendingLines,
      error,
      drawerOpen,
      openDrawer: () => setDrawerOpen(true),
      closeDrawer: () => setDrawerOpen(false),
      add: async (variantId, quantity = 1, attributes = []) => {
        setError(null);
        const result = await addToCart(locale, variantId, quantity, attributes);
        if (result.error) {
          setError(result.error);
          return result.error;
        }
        setCart(result.cart);
        const line = result.cart?.lines.find((l) => l.merchandise.id === variantId && sameAttributes(l.attributes, attributes));
        if (line) {
          const item = cartLineItem(line, quantity);
          // The ring size is not a Shopify variant: add it to item_variant ("Yellow Gold 14k / 6").
          const extra = attributes.filter((a) => a.key === RING_SIZE_ATTRIBUTE).map((a) => a.value);
          if (extra.length) item.item_variant = [item.item_variant === "Default Title" ? "" : item.item_variant, ...extra].filter(Boolean).join(" / ");
          pushEcommerceEvent("add_to_cart", { currency: line.cost.amountPerQuantity.currencyCode, value: item.price * quantity, items: [item] });
        }
        setDrawerOpen(true);
        return null;
      },
      setQuantity: (lineId, quantity) =>
        mutateLine(lineId, (c) => withLineQuantity(c, lineId, quantity), () => updateCartLine(locale, lineId, quantity)),
      remove: (lineId) => mutateLine(lineId, (c) => withLineQuantity(c, lineId, 0), () => removeCartLine(locale, lineId)),
    }),
    [cart, loading, pendingLines, error, drawerOpen, mutateLine, locale],
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer />
      <WishlistNotice />
    </CartContext.Provider>
  );
}
