"use client";

import Image from "next/image";
import { useState } from "react";
import { Button, Heading } from "@/components/ui";
import { Link, useI18n } from "@/i18n/client";
import { productAlt } from "@/lib/alt";
import { cx } from "@/lib/cx";
import { priceFrom } from "@/lib/price";
import { cardDescription, cardEyebrow, metalGroups, variantParam } from "@/lib/productCard";
import type { Image as ShopifyImage, ProductSummary } from "@/lib/shopify/types";
import { HoverVideo } from "./HoverVideo";
import { groupPrice, swatchTone } from "./ProductCard";

type EditorialFeatureProps = {
  product: ProductSummary;
  /** Photo of the left column (not clickable); without it the section is only the card, centered. */
  image: ShopifyImage | null;
};

const MAX_SWATCHES = 4;

/**
 * Featured section of an editorial collection: a large photo (4:5) on the left and a large card of
 * the featured product on the right, as tall as the photo with its content centered. Stacked on
 * mobile (photo first). The card shows the same data as ProductCard (category, name, gemstone and
 * cut, price, metal swatches, the "on hand" photo on hover) and a "Discover" button.
 */
export function EditorialFeature({ product, image }: EditorialFeatureProps) {
  const { dict } = useI18n();
  const metals = metalGroups(product, dict.card.metalNames);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  // The hover photo loads only after the first hover with a mouse.
  const [hoverReady, setHoverReady] = useState(false);
  // Checked on each hover: with reduced motion the hover photo is used instead of the video.
  const [reducedMotion, setReducedMotion] = useState(false);

  const active = metals.find((m) => m.key === activeKey) ?? null;
  const selectedKey = active?.key ?? metals[0]?.key;
  const href = `/products/${product.handle}${active ? `?variant=${variantParam(active.variant.id)}` : ""}`;
  const price = active ? groupPrice(active, dict.common.priceFrom) : priceFrom(product, dict.common.priceFrom);
  const photo = active?.image ?? product.featuredImage;
  const hoverVideo = !active?.image && !reducedMotion ? product.hoverVideo : null;
  const hover = !active?.image && !hoverVideo ? product.hoverImage : null;
  const eyebrow = cardEyebrow(product, dict.nav);
  const description = cardDescription(product);
  const shown = metals.slice(0, MAX_SWATCHES);

  const card = (
    <article className="flex flex-col items-center justify-center text-center">
      <Link
        href={href}
        tabIndex={-1}
        onPointerEnter={(event) => {
          if (event.pointerType !== "mouse") return;
          if (product.hoverVideo) setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
          if (hover || hoverVideo) setHoverReady(true);
        }}
        className="group/media relative block aspect-square w-full overflow-hidden bg-cream lg:w-[62%]"
      >
        {photo ? (
          <Image
            key={photo.url}
            src={photo.url}
            alt={productAlt(photo, product, dict.common)}
            fill
            sizes="(min-width: 1280px) 380px, (min-width: 1024px) 31vw, 100vw"
            className={cx(
              "object-contain p-8 mix-blend-multiply transition-opacity duration-500",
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
            sizes="(min-width: 1280px) 380px, (min-width: 1024px) 31vw, 100vw"
            className={cx(
              "opacity-0 transition-opacity duration-500 group-hover/media:opacity-100",
              product.hoverIsLifestyle ? "object-cover" : "object-contain p-8 mix-blend-multiply",
            )}
          />
        ) : null}
      </Link>

      <div className="mt-8 flex flex-col items-center">
        {eyebrow ? <p className="text-eyebrow uppercase tracking-eyebrow text-ink-muted">{eyebrow}</p> : null}
        <Heading level={2} size="h2" className={cx(eyebrow && "mt-3")}>
          <Link href={href} className="transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe">
            {product.title}
          </Link>
        </Heading>
        {description ? <p className="mt-2 font-serif text-body text-ink-muted">{description}</p> : null}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <p className="font-serif tracking-price text-ink lining-nums">{price}</p>
          {shown.length ? (
            <div role="group" aria-label={dict.card.metal} className="flex items-center">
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
            </div>
          ) : null}
        </div>
        <Button href={href} variant="secondary" className="mt-8">
          {dict.listing.discover}
        </Button>
      </div>
    </article>
  );

  if (!image) return <div className="mx-auto max-w-md">{card}</div>;

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
      <div className="relative aspect-4/5 overflow-hidden bg-cream">
        <Image src={image.url} alt={image.altText ?? ""} fill sizes="(min-width: 1280px) 616px, (min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
      {card}
    </div>
  );
}
