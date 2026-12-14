"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type FocusEvent, type PointerEvent } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { Button } from "@/components/ui";
import { WishlistButton } from "@/components/wishlist/WishlistButton";
import { useI18n } from "@/i18n/client";
import { fmt } from "@/i18n/format";
import { analyticsItem, pushEcommerceEvent } from "@/lib/analytics";
import { cx } from "@/lib/cx";
import { formatPrice } from "@/lib/shopify/format";
import type { Installments, Money, ProductOption, ProductVariant } from "@/lib/shopify/types";
import { READY_TO_SHIP_ATTRIBUTE, RING_SIZE_ATTRIBUTE } from "@/lib/ringSize";
import { consultationHref } from "@/lib/site";

type ProductPurchaseProps = {
  handle: string;
  /** Shopify product id (gid) and product type, for the view_item event. */
  productId: string;
  productType: string;
  title: string;
  options: ProductOption[];
  variants: ProductVariant[];
  /** Price shown before a variant is chosen ("From $X" when prices differ). */
  basePrice: string;
  installments: Record<string, Installments>;
  /** Ring sizes to choose from (rings and bands only). The size travels as a cart line attribute. */
  ringSizes?: readonly string[];
  /** Sizes from custom.ready_to_ship_size: marked with a small arrow and a "Ready to ship" tooltip. */
  readyToShipSizes?: readonly string[];
};

/** Shopify's placeholder option for products without real options (its name may come translated). */
const isDefaultOption = (option: ProductOption) =>
  option.values.length === 1 && (option.name === "Title" || option.values[0] === "Default Title");

const subscribeNever = () => () => {};
/** "?variant=ID" from the product card (numeric id of the variant). */
const readVariantParam = () => new URLSearchParams(window.location.search).get("variant");
const isMaterialName = (name: string) => /^(material|metal)/i.test(name.trim());

function installmentsLabel(data: Installments | undefined, template: string): string | null {
  if (!data?.eligible || !data.available) return null;
  return fmt(template, { count: data.installmentsCount ?? 4, price: formatPrice(data.pricePerTerm) });
}

/**
 * Price, option buttons (e.g. Material), Add to Cart and the mobile sticky bar.
 * Options with a single value, and products with a single variant, come preselected. A card link
 * with "?variant=ID" preselects that variant's metal (only the metal: the ring size stays a choice).
 */
export function ProductPurchase({
  handle,
  productId,
  productType,
  title,
  options,
  variants,
  basePrice,
  installments,
  ringSizes,
  readyToShipSizes = [],
}: ProductPurchaseProps) {
  const { add } = useCart();
  const { dict } = useI18n();
  const t = dict.product;
  const realOptions = useMemo(() => options.filter((option) => !isDefaultOption(option)), [options]);
  const defaults = useMemo<Record<string, string>>(() => {
    if (variants.length === 1) return Object.fromEntries(variants[0].selectedOptions.map((o) => [o.name, o.value]));
    return Object.fromEntries(realOptions.filter((o) => o.values.length === 1).map((o) => [o.name, o.values[0]]));
  }, [variants, realOptions]);
  const variantParam = useSyncExternalStore(subscribeNever, readVariantParam, () => null);
  const fromUrl = useMemo<Record<string, string>>(() => {
    const match = variantParam ? variants.find((v) => v.id.split("/").pop() === variantParam) : undefined;
    return Object.fromEntries(match?.selectedOptions.filter((o) => isMaterialName(o.name)).map((o) => [o.name, o.value]) ?? []);
  }, [variantParam, variants]);
  // null until the visitor picks something: until then, the defaults plus the metal from the URL.
  const [picked, setPicked] = useState<Record<string, string> | null>(null);
  const selected = picked ?? { ...defaults, ...fromUrl };
  const [ringSize, setRingSize] = useState<string | null>(null);
  const readySizes = ringSizes?.filter((size) => readyToShipSizes.includes(size)) ?? [];
  // Ring size whose "Ready to ship" tooltip is open (mouse hover, keyboard focus or touch).
  const [tip, setTip] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showSticky, setShowSticky] = useState(false);
  const buttonRef = useRef<HTMLDivElement>(null);

  // An open tooltip closes on a tap or click outside its size, and with Escape.
  useEffect(() => {
    if (!tip) return;
    const onPointerDown = (event: globalThis.PointerEvent) => {
      if ((event.target as Element | null)?.closest?.("[data-ready-tip]")?.getAttribute("data-ready-tip") !== tip) setTip(null);
    };
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setTip(null);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [tip]);

  const complete = realOptions.every((option) => selected[option.name]);
  const variant =
    variants.length === 1
      ? variants[0]
      : complete
        ? variants.find((v) => v.selectedOptions.every((o) => !realOptions.some((r) => r.name === o.name) || selected[o.name] === o.value))
        : undefined;
  const available = Boolean(variant?.availableForSale);
  const price = variant ? formatPrice(variant.price) : basePrice;
  const compareAt: Money | null =
    variant?.compareAtPrice && Number(variant.compareAtPrice.amount) > Number(variant.price.amount) ? variant.compareAtPrice : null;
  const installmentText = installmentsLabel(variant ? installments[variant.id] : undefined, t.installments);

  /** Whether a value can still be bought with the other current choices. */
  const isValueAvailable = (optionName: string, value: string) =>
    variants.some(
      (v) =>
        v.availableForSale &&
        v.selectedOptions.every((o) => (o.name === optionName ? o.value === value : !selected[o.name] || selected[o.name] === o.value)),
    );

  // Show the sticky bar once the main button has scrolled above the viewport. A scroll listener
  // (not IntersectionObserver) also catches jumps from "below the fold" to "above it".
  // view_item once per product: the preselected variant (single variant or "?variant=ID"), else the first available one.
  const viewedProduct = useRef<string | null>(null);
  useEffect(() => {
    if (viewedProduct.current === productId || !variants.length) return;
    viewedProduct.current = productId;
    const param = readVariantParam();
    const shown =
      (variants.length === 1 ? variants[0] : undefined) ??
      (param ? variants.find((v) => v.id.split("/").pop() === param) : undefined) ??
      variants.find((v) => v.availableForSale) ??
      variants[0];
    const item = analyticsItem({
      variantId: shown.id,
      productId,
      title,
      variantTitle: shown.title,
      productType,
      price: shown.price.amount,
      quantity: 1,
    });
    pushEcommerceEvent("view_item", { currency: shown.price.currencyCode, value: item.price, items: [item] });
  }, [productId, productType, title, variants]);

  useEffect(() => {
    const target = buttonRef.current;
    if (!target) return;
    let frame = 0;
    const check = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setShowSticky(target.getBoundingClientRect().bottom < 0));
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  /** Shows a validation error; from the sticky bar, scrolls back so the choices and the error are in view. */
  function showChoiceError(message: string) {
    setError(message);
    const target = buttonRef.current;
    if (target && target.getBoundingClientRect().bottom < 0) target.scrollIntoView({ block: "end" });
  }

  async function addToCart() {
    if (!variant || !available) {
      const missing = realOptions.find((o) => !selected[o.name]);
      showChoiceError(missing ? fmt(t.chooseOption, { option: missing.name.toLowerCase() }) : t.soldOutOption);
      return;
    }
    if (ringSizes?.length && !ringSize) {
      showChoiceError(t.chooseRingSize);
      return;
    }
    setError(null);
    setAdding(true);
    const attributes = ringSize ? [{ key: RING_SIZE_ATTRIBUTE, value: ringSize }] : [];
    if (ringSize && readySizes.includes(ringSize)) attributes.push({ key: READY_TO_SHIP_ATTRIBUTE, value: "Yes" });
    const message = await add(variant.id, 1, attributes);
    setAdding(false);
    if (message) setError(dict.cart.errors[message]);
  }

  const soldOut = Boolean(variant) && !available;
  const label = adding ? t.adding : soldOut ? t.soldOutButton : t.addToCart;

  return (
    <div>
      <div>
        <p className="font-display text-h3 text-brand">
          {price}
          {compareAt ? <s className="ml-3 font-sans text-small text-ink-muted">{formatPrice(compareAt)}</s> : null}
        </p>
        {installmentText ? <p className="mt-2 text-small text-ink-muted">{installmentText}</p> : null}
      </div>

      {realOptions.map((option) => (
        <fieldset key={option.name} className="mt-8">
          <legend className="text-small font-medium">
            {option.name}
            {selected[option.name] ? <span className="font-normal text-ink-muted">: {selected[option.name]}</span> : null}
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {option.values.map((value) => {
              const isSelected = selected[option.name] === value;
              const possible = isValueAvailable(option.name, value);
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setPicked({ ...selected, [option.name]: value });
                    setError(null);
                  }}
                  className={cx(
                    "min-h-control-sm border px-4 py-2 text-small transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe",
                    isSelected ? "border-brand bg-brand text-cream" : "border-line bg-white text-ink hover:border-brand",
                    !possible && !isSelected && "text-ink-muted line-through",
                  )}
                >
                  {value}
                  {!possible ? <span className="sr-only"> {t.optionSoldOut}</span> : null}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}

      {ringSizes?.length ? (
        <fieldset className="mt-8">
          <legend className="text-small font-medium">
            {t.ringSizeLabel}
            {ringSize ? <span className="font-normal text-ink-muted">: {ringSize}</span> : null}
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {ringSizes.map((size) => {
              const isSelected = ringSize === size;
              const ready = readySizes.includes(size);
              const button = (
                <button
                  key={size}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setRingSize(size);
                    setError(null);
                  }}
                  {...(ready
                    ? {
                        onPointerEnter: (event: PointerEvent) => event.pointerType === "mouse" && setTip(size),
                        onPointerLeave: (event: PointerEvent) => event.pointerType === "mouse" && setTip((open) => (open === size ? null : open)),
                        onPointerDown: (event: PointerEvent) => event.pointerType !== "mouse" && setTip(size),
                        onFocus: (event: FocusEvent<HTMLButtonElement>) => event.currentTarget.matches(":focus-visible") && setTip(size),
                        onBlur: () => setTip((open) => (open === size ? null : open)),
                      }
                    : {})}
                  className={cx(
                    "min-h-control-sm border px-4 py-2 text-small transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe",
                    isSelected ? "border-brand bg-brand text-cream" : "border-line bg-white text-ink hover:border-brand",
                  )}
                >
                  {size}
                  {ready ? (
                    <>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 12 12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.25}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="ml-1 inline-block size-2.5 align-baseline"
                      >
                        <path d="M3.5 8.5 8.5 3.5M4.5 3.5h4v4" />
                      </svg>
                      <span className="sr-only">, {t.readyToShip}</span>
                    </>
                  ) : null}
                </button>
              );
              if (!ready) return button;
              return (
                <span key={size} data-ready-tip={size} className="relative">
                  {button}
                  {tip === size ? (
                    <span
                      aria-hidden="true"
                      // Centered over the size, nudged back inside the screen near its edges.
                      ref={(el) => {
                        if (!el) return;
                        const box = el.getBoundingClientRect();
                        const shift = Math.max(8 - box.left, Math.min(0, window.innerWidth - 8 - box.right));
                        if (shift) el.style.marginLeft = `${shift}px`;
                      }}
                      className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 whitespace-nowrap bg-ink px-2.5 py-1.5 text-eyebrow uppercase tracking-eyebrow text-white motion-safe:animate-tip-in"
                    >
                      {t.readyToShip}
                    </span>
                  ) : null}
                </span>
              );
            })}
          </div>
          {readySizes.length ? <p className="mt-3 text-small text-ink-muted">{t.otherSizesMadeToOrder}</p> : null}
        </fieldset>
      ) : null}

      <div ref={buttonRef} className="mt-8 grid gap-3">
        <div className="flex gap-3">
          <Button onClick={addToCart} disabled={adding || soldOut} className="flex-1">
            {label}
          </Button>
          <WishlistButton handle={handle} title={title} price={variant?.price ?? variants[0]?.price ?? null} variant="square" />
        </div>
        <Button href={consultationHref} variant="secondary" className="w-full">
          {dict.common.bookConsultation}
        </Button>
        {error ? (
          <p role="alert" className="text-small font-medium">
            {error}
          </p>
        ) : null}
      </div>

      {/* Mobile sticky bar, shown once the main button has scrolled out of view */}
      <div
        aria-hidden={!showSticky}
        inert={!showSticky}
        className={cx(
          "fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white px-gutter py-3 transition-transform lg:hidden",
          showSticky ? "translate-y-0" : "pointer-events-none translate-y-full",
        )}
      >
        <div className="flex items-center gap-4">
          <div className="min-w-0 flex-1">
            <p className="truncate text-small font-medium">{title}</p>
            <p className="text-small text-ink-muted">{price}</p>
          </div>
          <Button onClick={addToCart} disabled={adding || soldOut}>
            {label}
          </Button>
        </div>
      </div>
    </div>
  );
}
