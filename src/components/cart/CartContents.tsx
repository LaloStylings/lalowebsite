"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Link, useI18n } from "@/i18n/client";
import { fmt } from "@/i18n/format";
import { Button, Icon } from "@/components/ui";
import { pushCartEvent } from "@/lib/analytics";
import { cx } from "@/lib/cx";
import { READY_TO_SHIP_ATTRIBUTE, RING_SIZE_ATTRIBUTE } from "@/lib/ringSize";
import { formatPrice } from "@/lib/shopify/format";
import { collectionHandles, collectionHref } from "@/lib/site";
import { useCart } from "./CartProvider";

type CartContentsProps = {
  /** Called when the shopper follows a link (closes the drawer). */
  onNavigate?: () => void;
  /** Wider layout for the /cart page. */
  layout?: "drawer" | "page";
};

/** Cart lines, subtotal and checkout. Shared by the cart drawer and the /cart page. */
export function CartContents({ onNavigate, layout = "drawer" }: CartContentsProps) {
  const { cart, loading, pendingLines, error: errorCode, setQuantity, remove } = useCart();
  const { dict } = useI18n();
  const t = dict.cart;
  const error = errorCode ? t.errors[errorCode] : null;
  const lines = cart?.lines ?? [];
  // view_cart on the /cart page, once it loads with lines (the drawer sends its own on each opening).
  const viewSent = useRef(false);
  useEffect(() => {
    if (layout !== "page" || viewSent.current || !cart?.lines.length) return;
    viewSent.current = true;
    pushCartEvent("view_cart", cart);
  }, [layout, cart]);

  if (loading) {
    return (
      <p role="status" className="py-12 text-center text-ink-muted">
        {t.loading}
      </p>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="font-display text-h3 uppercase tracking-heading text-brand">{t.empty}</p>
        <p className="mx-auto mt-4 max-w-xs text-ink-muted">{t.emptyText}</p>
        <Button href={collectionHref(collectionHandles.newArrivals)} onClick={onNavigate} className="mt-8">
          {dict.common.shopNewArrivals}
        </Button>
        {error ? (
          <p role="alert" className="mt-6 text-small font-medium">
            {error}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div className={cx("flex flex-col", layout === "drawer" && "min-h-full")}>
      <ul className="divide-y divide-line border-y border-line">
        {lines.map((line) => {
          const { merchandise } = line;
          const image = merchandise.image ?? merchandise.product.featuredImage;
          const options = merchandise.selectedOptions.filter((o) => o.name !== "Title");
          const pending = pendingLines.has(line.id);
          return (
            <li key={line.id} className={cx("flex gap-4 py-5 transition-opacity", pending && "opacity-60")} aria-busy={pending}>
              <Link
                href={`/products/${merchandise.product.handle}`}
                onClick={onNavigate}
                className="relative aspect-square w-24 shrink-0 overflow-hidden border border-line bg-white"
              >
                {image ? (
                  <Image src={image.url} alt={image.altText ?? merchandise.product.title} fill sizes="96px" className="object-cover" />
                ) : null}
              </Link>
              <div className="flex flex-1 flex-col gap-1">
                <div className="flex items-start justify-between gap-4">
                  <Link
                    href={`/products/${merchandise.product.handle}`}
                    onClick={onNavigate}
                    className="font-display text-h4 uppercase tracking-heading text-brand hover:text-ink"
                  >
                    {merchandise.product.title}
                  </Link>
                  <p className="text-small font-medium">{formatPrice(line.cost.totalAmount)}</p>
                </div>
                {options.map((option) => (
                  <p key={option.name} className="text-small text-ink-muted">
                    {option.name}: {option.value}
                  </p>
                ))}
                {line.attributes.map((attribute) => (
                  <p key={attribute.key} className="text-small text-ink-muted">
                    {attribute.key === READY_TO_SHIP_ATTRIBUTE
                      ? dict.product.readyToShip
                      : `${attribute.key === RING_SIZE_ATTRIBUTE ? dict.product.ringSizeLabel : attribute.key}: ${attribute.value}`}
                  </p>
                ))}
                <div className="mt-auto flex items-center justify-between gap-4 pt-2">
                  <div className="flex items-center border border-line" role="group" aria-label={fmt(t.quantityOf, { title: merchandise.product.title })}>
                    <button
                      type="button"
                      onClick={() => setQuantity(line.id, line.quantity - 1)}
                      disabled={pending}
                      className="inline-flex size-control-sm items-center justify-center hover:text-brand disabled:opacity-40 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-taupe"
                    >
                      <Icon name="minus" label={t.decrease} className="size-4" />
                    </button>
                    <span className="w-8 text-center text-small" aria-live="polite">
                      {line.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(line.id, line.quantity + 1)}
                      disabled={pending}
                      className="inline-flex size-control-sm items-center justify-center hover:text-brand disabled:opacity-40 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-taupe"
                    >
                      <Icon name="plus" label={t.increase} className="size-4" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(line.id)}
                    disabled={pending}
                    className="text-small text-ink-muted underline decoration-1 underline-offset-4 hover:text-brand disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe"
                  >
                    {t.remove}
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className={cx("pt-6", layout === "drawer" && "mt-auto")}>
        {error ? (
          <p role="alert" className="mb-4 text-small font-medium">
            {error}
          </p>
        ) : null}
        <div className="flex items-center justify-between">
          <p className="font-medium">{t.subtotal}</p>
          <p className="font-medium">{cart ? formatPrice(cart.cost.subtotalAmount) : ""}</p>
        </div>
        <p className="mt-2 text-small text-ink-muted">{t.taxesNote}</p>
        {cart ? (
          <Button
            href={cart.checkoutUrl}
            onClick={() => pushCartEvent("begin_checkout", cart)}
            className="mt-6 w-full"
            aria-disabled={pendingLines.size > 0 || undefined}
          >
            {t.checkout}
          </Button>
        ) : null}
      </div>
    </div>
  );
}
