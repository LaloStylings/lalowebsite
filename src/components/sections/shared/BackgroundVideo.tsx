"use client";

import { useEffect, useRef, useState } from "react";
import { cx } from "@/lib/cx";

type BackgroundVideoProps = {
  src: string;
  poster: string;
  className?: string;
};

/**
 * Decorative background video. The file only loads when the video comes near the
 * viewport (the poster shows until then), it plays muted in a loop, pauses when
 * off screen, and stays on the poster if the user prefers reduced motion.
 */
export function BackgroundVideo({ src, poster, className }: BackgroundVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    const sync = () => {
      if (visible && !reduce.matches) video.play().catch(() => {});
      else video.pause();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) setLoad(true);
        sync();
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(video);
    reduce.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      reduce.removeEventListener("change", sync);
    };
  }, []);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      aria-hidden="true"
      className={cx("absolute inset-0 size-full object-cover", className)}
      onLoadedData={(event) => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!reduce) event.currentTarget.play().catch(() => {});
      }}
    >
      {load ? <source src={src} type="video/mp4" /> : null}
    </video>
  );
}
