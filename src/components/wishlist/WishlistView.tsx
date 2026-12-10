"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { ProductCard } from "@/components/shop/ProductCard";
import { Button, Container, Heading, Icon, Section } from "@/components/ui";
import { useI18n } from "@/i18n/client";
import type { WishlistProduct } from "@/lib/shopify";
import { isRingProduct } from "@/lib/ringSize";
import { collectionHandles, collectionHref } from "@/lib/site";
import { forgetMissing, mergeIntoWishlist, useWishlist } from "@/lib/wishlist";

/** Handles shared in the URL (?items=a,b), or null when the visitor looks at their own list. */
function useSharedHandles(): string[] | null {
  const search = useSyncExternalStore(
    (onChange) => {
      window.addEventListener("popstate", onChange);
      return () => window.removeEventListener("popstate", onChange);
    },
    () => window.location.search,
    () => "",
  );
  const items = new URLSearchParams(search).get("items");
  return items ? items.split(",").map((h) => h.trim()).filter((h) => /^[a-z0-9-]+$/.test(h)) : null;
}

type Loaded = { key: string; products: WishlistProduct[]; error?: boolean };

function AddToCart({ item }: { item: WishlistProduct }) {
  const { dict } = useI18n();
  const { add } = useCart();
  const [adding, setAdding] = useState(false);
  const { product, singleVariantId } = item;

  // Rings need a size, chosen on the product page.
  if (!singleVariantId || isRingProduct(product.productType) || !product.availableForSale) {
    return (
      <Button href={`/products/${product.handle}`} variant="secondary" size="compact" className="w-full">
        {product.availableForSale ? dict.wishlist.chooseOptions : dict.common.soldOut}
      </Button>
    );
  }
  return (
    <Button
      size="compact"
      className="w-full"
      disabled={adding}
      onClick={async () => {
        setAdding(true);
        await add(singleVariantId, 1);
        setAdding(false);
      }}
    >
      {adding ? dict.wishlist.adding : dict.wishlist.addToCart}
    </Button>
  );
}

/**
 * Wishlist grid with fresh Shopify data. Pieces that no longer exist leave the saved list on their
 * own. "Share wishlist" copies a link with the handles; opening it shows that list with
 * "Save to my wishlist".
 */
export function WishlistView() {
  const { dict, locale, localize } = useI18n();
  const t = dict.wishlist;
  const saved = useWishlist();
  const shared = useSharedHandles();
  const handles = shared ?? saved;
  const key = handles.join(",");
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  // Shown when the browser cannot copy: the visitor copies the link by hand.
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the list lives in localStorage, known only after hydration
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!key) return;
    const controller = new AbortController();
    fetch(`/api/wishlist?handles=${encodeURIComponent(key)}&lang=${locale}`, { signal: controller.signal })
      .then(async (response) => {
        const data = (await response.json()) as { products: WishlistProduct[]; missing: string[]; error?: boolean };
        setLoaded({ key, products: data.products, error: !response.ok || data.error });
        if (!shared) forgetMissing(data.missing);
      })
      .catch((error: Error) => {
        if (error.name !== "AbortError") setLoaded({ key, products: [], error: true });
      });
    return () => controller.abort();
  }, [key, locale, shared]);

  // Keep the saved order (newest first); drop pieces the visitor just removed.
  const items = loaded ? handles.map((h) => loaded.products.find((p) => p.product.handle === h)).filter((p): p is WishlistProduct => Boolean(p)) : [];
  const loading = Boolean(key) && loaded?.key !== key && !(loaded && handles.every((h) => loaded.products.some((p) => p.product.handle === h)));
  const count = items.length;

  async function share() {
    const url = `${window.location.origin}${localize("/wishlist")}?items=${saved.join(",")}`; // handles are URL-safe (a-z, 0-9, -)
    try {
      if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
        await navigator.share({ title: t.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setNotice(t.shareCopied);
    } catch {
      setShareUrl(url);
    }
  }

  const title = shared ? t.sharedTitle : t.title;

  let body;
  if (!hydrated || loading) {
    body = (
      <p role="status" className="mt-12 text-ink-muted">
        {t.loading}
      </p>
    );
  } else if (loaded?.error && !count) {
    body = (
      <p role="alert" className="mt-12 text-ink-muted">
        {t.error}
      </p>
    );
  } else if (!count) {
    body = (
      <div className="mx-auto mt-12 max-w-md py-12 text-center">
        <Icon name="heart" className="mx-auto size-10 text-brand" />
        <p className="mt-6 font-display text-h3 uppercase tracking-heading text-brand">{t.empty}</p>
        <p className="mt-4 text-ink-muted">{t.emptyText}</p>
        <Button href={collectionHref(collectionHandles.newArrivals)} className="mt-8">
          {dict.common.shopNewArrivals}
        </Button>
      </div>
    );
  } else {
    body = (
      <ul className="mt-12 grid grid-cols-2 gap-x-3 gap-y-12 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.product.handle} className="flex flex-col gap-4">
            <ProductCard product={item.product} hideDescriptionOnMobile sizes="(min-width: 1280px) 400px, (min-width: 1024px) 32vw, 50vw" />
            <AddToCart item={item} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <Section>
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-6">
          <div>
            <Heading level={1} size="h2">
              {title}
            </Heading>
            {shared ? <p className="mt-3 text-ink-muted">{t.sharedText}</p> : null}
            {hydrated && count ? (
              <p className="mt-3 text-eyebrow font-medium uppercase tracking-eyebrow text-brand">
                {count} {count === 1 ? dict.common.piece : dict.common.pieces}
              </p>
            ) : null}
          </div>
          {hydrated && count ? (
            <div className="flex flex-col items-start gap-2 sm:items-end">
              {shared ? (
                <Button
                  variant="secondary"
                  onClick={() => {
                    mergeIntoWishlist(items.map((i) => i.product.handle));
                    setNotice(t.savedShared);
                  }}
                >
                  <Icon name="heart" className="size-4" />
                  {t.saveShared}
                </Button>
              ) : (
                <Button variant="secondary" onClick={share}>
                  {t.share}
                </Button>
              )}
              {shareUrl ? (
                <input
                  readOnly
                  value={shareUrl}
                  aria-label={t.share}
                  onFocus={(event) => event.currentTarget.select()}
                  className="h-control-sm w-72 rounded-input border border-ink-muted bg-white px-3 text-small text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe"
                />
              ) : null}
              <p role="status" className="min-h-5 text-small text-ink-muted">
                {notice ?? ""}
              </p>
            </div>
          ) : null}
        </div>
        {body}
      </Container>
    </Section>
  );
}
