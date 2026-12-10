"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Dialog, Icon } from "@/components/ui";
import { useI18n } from "@/i18n/client";
import { cx } from "@/lib/cx";
import type { Image as ShopifyImage } from "@/lib/shopify/types";

type GalleryImage = ShopifyImage & { alt: string };

/**
 * Product photos. Mobile: swipeable track (scroll-snap) with position dots.
 * Desktop: large photo with thumbnails. Clicking a photo opens a full-screen zoom.
 */
export function ProductGallery({ images }: { images: GalleryImage[] }) {
  const { dict } = useI18n();
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  if (images.length === 0) return <div className="aspect-square bg-cream" />;

  const goTo = (index: number) => {
    const next = (index + images.length) % images.length;
    setActive(next);
    const track = trackRef.current;
    if (track) track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
  };

  const current = images[active];

  return (
    <div>
      {/* Mobile: swipe */}
      <div className="lg:hidden">
        <div
          ref={trackRef}
          data-lenis-prevent-horizontal
          onScroll={(event) => {
            const track = event.currentTarget;
            const index = Math.round(track.scrollLeft / track.clientWidth);
            if (index !== active) setActive(index);
          }}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
          aria-label={dict.product.photos}
          role="region"
        >
          {images.map((image, index) => (
            <button
              key={image.url}
              type="button"
              onClick={() => setZoom(true)}
              className="relative aspect-square w-full shrink-0 snap-start bg-white"
              aria-label={`Zoom photo ${index + 1} of ${images.length}`}
            >
              <Image src={image.url} alt={image.alt} fill priority={index === 0} sizes="100vw" className="object-contain" />
            </button>
          ))}
        </div>
        {images.length > 1 ? (
          <div className="mt-4 flex justify-center gap-2" aria-hidden="true">
            {images.map((image, index) => (
              <span key={image.url} className={cx("h-px w-6", index === active ? "bg-brand" : "bg-line")} />
            ))}
          </div>
        ) : null}
      </div>

      {/* Desktop: main photo + thumbnails */}
      <div className="hidden lg:block">
        <button
          type="button"
          onClick={() => setZoom(true)}
          className="relative block aspect-square w-full cursor-zoom-in overflow-hidden bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe"
          aria-label={dict.product.zoom}
        >
          <Image src={current.url} alt={current.alt} fill priority sizes="50vw" className="object-contain" />
        </button>
        {images.length > 1 ? (
          <ul className="mt-4 grid grid-cols-6 gap-3">
            {images.map((image, index) => (
              <li key={image.url}>
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  aria-label={`Show photo ${index + 1} of ${images.length}`}
                  aria-current={index === active}
                  className={cx(
                    "relative block aspect-square w-full overflow-hidden border bg-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe",
                    index === active ? "border-brand" : "border-line hover:border-ink-muted",
                  )}
                >
                  <Image src={image.url} alt="" fill sizes="8vw" className="object-cover" />
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <Dialog open={zoom} onClose={() => setZoom(false)} label={dict.product.zoomed} size="fullscreen">
        <div className="relative flex h-dvh items-center justify-center bg-white p-4">
          <div className="relative size-full">
            <Image src={current.url} alt={current.alt} fill sizes="100vw" className="object-contain" />
          </div>
          {images.length > 1 ? (
            <div className="absolute inset-x-0 bottom-6 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => goTo(active - 1)}
                className="inline-flex size-control items-center justify-center border border-brand bg-white text-brand hover:bg-brand hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe"
              >
                <Icon name="chevron-left" label={dict.product.previousPhoto} />
              </button>
              <button
                type="button"
                onClick={() => goTo(active + 1)}
                className="inline-flex size-control items-center justify-center border border-brand bg-white text-brand hover:bg-brand hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe"
              >
                <Icon name="chevron-right" label={dict.product.nextPhoto} />
              </button>
            </div>
          ) : null}
        </div>
      </Dialog>
    </div>
  );
}
