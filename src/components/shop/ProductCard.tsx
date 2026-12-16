"use client";

import Image from "next/image";
import { useState } from "react";
import { WishlistButton } from "@/components/wishlist/WishlistButton";
import { Link, useI18n } from "@/i18n/client";
import { fmt } from "@/i18n/format";
import { productAlt } from "@/lib/alt";
import { cx } from "@/lib/cx";
import { priceFrom } from "@/lib/price";
import { cardDescription, cardEyebrow, metalGroups, variantParam, type MetalGroup, type MetalTone } from "@/lib/productCard";
import { formatPrice } from "@/lib/shopify/format";
import type { ProductSummary } from "@/lib/shopify/types";
import { HoverVideo } from "./HoverVideo";

type ProductCardProps = {
  product: ProductSummary;
  /** `sizes` hint for the photo, matching the grid or carousel it lives in. */
  sizes: string;
  priority?: boolean;
  /** "compact": photo, name and price only (side menu, search panel). */
  layout?: "full" | "compact";
  /** Hides the short description below the md breakpoint (two-column grids on mobile). */
  hideDescriptionOnMobile?: boolean;
  /** Called when the card is followed (e.g. to close the panel it lives in). */
  onNavigate?: () => void;
};

const MAX_SWATCHES = 4;

/** Subtle gradient per metal, from the metal tokens. */
export const swatchTone: Record<MetalTone, string> = {
  yellow: "from-metal-yellow-light to-metal-yellow",
  white: "from-metal-white-light to-metal-white",
  platinum: "from-metal-platinum-light to-metal-platinum",
  rose: "from-metal-rose-light to-metal-rose",
};

export const groupPrice = (group: MetalGroup, fromTemplate: string) =>
  Number(group.min.amount) === Number(group.max.amount)
    ? formatPrice(group.min)
    : fmt(fromTemplate, { price: formatPrice(group.min) });

/**
 * Product card used across the site (Roberto Coin style): square photo on cream with the second
 * photo on hover, metal count and wishlist heart over the photo; below, eyebrow (brand collection or
 * category), name, short description (gemstone and cut), price and metal swatches.
 * Hovering or tapping a swatch shows that metal's photo and price; the card then links to the
 * product page with that variant preselected (?variant=ID).
 */
export function ProductCard({ product, sizes, priority, layout = "full", hideDescriptionOnMobile, onNavigate }: ProductCardProps) {
  const { dict } = useI18n();
  const compact = layout === "compact";
  const metals = compact ? [] : metalGroups(product, dict.card.metalNames);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  // The second photo loads only after the first hover with a mouse.
  const [hoverReady, setHoverReady] = useState(false);
  // Checked on each hover: with reduced motion the hover photo is used instead of the video.
  const [reducedMotion, setReducedMotion] = useState(false);

  const active = metals.find((m) => m.key === activeKey) ?? null;
  const selectedKey = active?.key ?? metals[0]?.key;
  const href = `/products/${product.handle}${active ? `?variant=${variantParam(active.variant.id)}` : ""}`;
  const price = active ? groupPrice(active, dict.common.priceFrom) : priceFrom(product, dict.common.priceFrom);

  const image = active?.image ?? product.featuredImage;
  const hoverVideo = !active?.image && !reducedMotion ? product.hoverVideo : null;
  const hover = !active?.image && !hoverVideo ? product.hoverImage : null;
  const eyebrow = compact ? null : cardEyebrow(product, dict.nav);
  const description = compact ? null : cardDescription(product);
  const shown = metals.slice(0, MAX_SWATCHES);
  const extra = metals.length - shown.length;

  return (
    <article className="group/card relative">
      <Link
        href={href}
        onClick={onNavigate}
        tabIndex={-1}
        data-carousel-media
        onPointerEnter={(event) => {
          if (event.pointerType !== "mouse") return;
          if (product.hoverVideo) setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
          if (hover || hoverVideo) setHoverReady(true);
        }}
        className="group/media relative block aspect-square overflow-hidden bg-cream"
      >
        {image ? (
          <Image
            key={image.url}
            src={image.url}
            alt={productAlt(image, product, dict.common)}
            fill
            sizes={sizes}
            priority={priority}
            className={cx(
              "object-contain mix-blend-multiply transition-opacity duration-500",
              compact ? "p-3" : "p-6 md:p-8",
              (hover || hoverVideo) && hoverReady && "group-hover/media:opacity-0",
            )}
          />
        ) : null}
        {hoverVideo && hoverReady ? <HoverVideo video={hoverVideo} /> : null}
        {hover && hoverReady ? (
          <Image
            src={hover.url}
            alt=""
            fill
            sizes={sizes}
            className={cx(
              "opacity-0 transition-opacity duration-500 group-hover/media:opacity-100",
              product.hoverIsLifestyle ? "object-cover" : "object-contain mix-blend-multiply",
              !product.hoverIsLifestyle && (compact ? "p-3" : "p-6 md:p-8"),
            )}
          />
        ) : null}
        {!product.availableForSale ? (
          <span className="absolute top-3 left-3 bg-white px-2 py-1 text-eyebrow font-medium uppercase tracking-eyebrow text-ink">
            {dict.common.soldOut}
          </span>
        ) : null}
        {metals.length > 1 ? (
          <span className="absolute right-3 bottom-3 text-eyebrow uppercase tracking-eyebrow text-ink-muted">
            {fmt(dict.card.metals, { count: metals.length })}
          </span>
        ) : null}
      </Link>

      {!compact ? (
        <WishlistButton
          handle={product.handle}
          title={product.title}
          price={active?.min ?? product.priceRange.minVariantPrice}
          className="absolute top-2 right-2 md:opacity-0 md:group-hover/card:opacity-100 md:focus-visible:opacity-100 md:aria-pressed:opacity-100"
        />
      ) : null}

      <div className={compact ? "pt-3" : "pt-5"}>
        {eyebrow ? <p className="text-eyebrow uppercase tracking-eyebrow text-ink-muted">{eyebrow}</p> : null}
        <h3 className={cx(compact ? "text-eyebrow" : "text-small", "font-medium uppercase tracking-button text-ink", eyebrow && "mt-2")}>
          <Link
            href={href}
            onClick={onNavigate}
            className="transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe"
          >
            {product.title}
          </Link>
        </h3>
        {description ? (
          <p className={cx("mt-1 font-serif text-body text-ink-muted", hideDescriptionOnMobile && "hidden md:block")}>{description}</p>
        ) : null}

        <div className={cx("flex flex-wrap items-center justify-between gap-x-3 gap-y-2", compact ? "mt-1" : "mt-3")}>
          <p className={cx("font-serif tracking-price text-ink lining-nums", compact ? "text-small" : "text-body")}>{price}</p>
          {shown.length ? (
            <div role="group" aria-label={dict.card.metal} className="flex shrink-0 items-center">
              {shown.map((metal) => (
                <button
                  key={metal.key}
                  type="button"
                  aria-label={metal.label}
                  aria-pressed={metal.key === selectedKey}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setActiveKey(metal.key);
                  }}
                  onClick={() => setActiveKey(metal.key)}
                  className="group/swatch inline-flex size-6 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-taupe"
                >
                  <span
                    aria-hidden="true"
                    className={cx(
                      "size-4.5 rounded-full bg-linear-135 ring-offset-2 ring-offset-white",
                      swatchTone[metal.tone],
                      metal.key === selectedKey ? "ring-1 ring-brand" : "group-hover/swatch:ring-1 group-hover/swatch:ring-line",
                    )}
                  />
                </button>
              ))}
              {extra > 0 ? (
                <span className="ml-1 text-eyebrow text-ink-muted">
                  <span aria-hidden="true">+{extra}</span>
                  <span className="sr-only">{fmt(dict.card.moreMetals, { count: extra })}</span>
                </span>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
