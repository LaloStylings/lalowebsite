"use client";

import { useSyncExternalStore } from "react";
import { pushEvent } from "@/lib/analytics";

/**
 * Wishlist without customer accounts: product handles saved in localStorage, shared across
 * components with useSyncExternalStore (the header counter updates at once, and other tabs
 * follow through the "storage" event).
 */

const KEY = "ls-wishlist";
const EMPTY: readonly string[] = [];

let cache: readonly string[] | null = null;
const listeners = new Set<() => void>();

function load(): readonly string[] {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((h): h is string => typeof h === "string" && /^[a-z0-9-]+$/.test(h)) : EMPTY;
  } catch {
    return EMPTY;
  }
}

function save(handles: readonly string[]) {
  cache = handles;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(handles));
  } catch {
    // Storage disabled: the list still works until the page reloads.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY) return;
    cache = null;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

const getSnapshot = () => (cache ??= load());
const getServerSnapshot = () => EMPTY;

/** Saved product handles, newest first. Empty on the server and before hydration. */
export function useWishlist(): readonly string[] {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** Price sent to Google Tag Manager with the wishlist events. */
export type WishlistPrice = { amount: string; currencyCode: string } | null;

/** Notice shown after saving a piece ("Saved to your wishlist · View"). */
let notice = 0;
const noticeListeners = new Set<() => void>();
export const useWishlistNotice = () =>
  useSyncExternalStore(
    (listener) => {
      noticeListeners.add(listener);
      return () => noticeListeners.delete(listener);
    },
    () => notice,
    () => 0,
  );

export function addToWishlist(handle: string, price: WishlistPrice) {
  const current = getSnapshot();
  if (current.includes(handle)) return;
  save([handle, ...current]);
  pushEvent("add_to_wishlist", { handle, value: price ? Number(price.amount) : undefined, currency: price?.currencyCode });
  notice += 1;
  noticeListeners.forEach((listener) => listener());
}

export function removeFromWishlist(handle: string, price: WishlistPrice) {
  const current = getSnapshot();
  if (!current.includes(handle)) return;
  save(current.filter((h) => h !== handle));
  pushEvent("remove_from_wishlist", { handle, value: price ? Number(price.amount) : undefined, currency: price?.currencyCode });
}

/** Adds several handles at once (a shared list), without events or notice per piece. */
export function mergeIntoWishlist(handles: string[]) {
  const current = getSnapshot();
  save([...current, ...handles.filter((h) => !current.includes(h))]);
}

/** Drops handles of products that no longer exist in Shopify. */
export function forgetMissing(handles: string[]) {
  if (!handles.length) return;
  save(getSnapshot().filter((h) => !handles.includes(h)));
}
