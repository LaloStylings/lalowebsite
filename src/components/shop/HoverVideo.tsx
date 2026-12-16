"use client";

import { useEffect, useRef } from "react";
import type { ProductSummary } from "@/lib/shopify/types";

/**
 * Product video shown over the card photo on hover. Must be a direct child of the `group/media`
 * link, whose hover drives it: it plays once from the start each time the mouse enters, stays on
 * the last frame and pauses when the mouse leaves. Mount it only after the first hover, since the
 * file starts downloading right away.
 */
export function HoverVideo({ video }: { video: NonNullable<ProductSummary["hoverVideo"]> }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = ref.current;
    const media = element?.parentElement;
    if (!element || !media) return;

    const play = () => {
      element.currentTime = 0;
      element.play().catch(() => {});
    };
    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === "mouse") play();
    };
    const onLeave = () => element.pause();

    // The pointerenter that mounted the video has already fired.
    if (media.matches(":hover")) play();
    media.addEventListener("pointerenter", onEnter);
    media.addEventListener("pointerleave", onLeave);
    return () => {
      media.removeEventListener("pointerenter", onEnter);
      media.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <video
      ref={ref}
      src={video.url}
      poster={video.poster ?? undefined}
      muted
      playsInline
      preload="auto"
      aria-hidden="true"
      className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover/media:opacity-100"
    />
  );
}
