"use client";

import Image from "next/image";
import { useState } from "react";
import { cx } from "@/lib/cx";
import type { Image as ShopifyImage } from "@/lib/shopify/types";

/** Product photos: large square image and a row of thumbnails to switch between them. */
export function ProductGallery({ images, title }: { images: ShopifyImage[]; title: string }) {
  const [active, setActive] = useState(0);
  const current = images[active];
  if (!current) return <div className="aspect-square bg-cream" />;

  return (
    <div>
      <div className="relative aspect-square overflow-hidden bg-white">
        <Image
          src={current.url}
          alt={current.altText ?? title}
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-contain"
        />
      </div>
      {images.length > 1 ? (
        <ul className="mt-3 grid grid-cols-5 gap-3 px-gutter lg:px-0">
          {images.map((image, index) => (
            <li key={image.url}>
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Show image ${index + 1} of ${images.length}`}
                aria-current={index === active}
                className={cx(
                  "relative block aspect-square w-full overflow-hidden border bg-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe",
                  index === active ? "border-brand" : "border-line hover:border-ink-muted",
                )}
              >
                <Image src={image.url} alt="" fill sizes="20vw" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
