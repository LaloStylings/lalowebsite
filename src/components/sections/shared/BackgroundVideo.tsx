"use client";

import { useEffect, useRef, useState } from "react";
import { cx } from "@/lib/cx";

type BackgroundVideoProps = {
  src: string;
  /** Poster shown until the video plays. Omit it when an optimized image already sits underneath. */
  poster?: string;
  className?: string;
};

/**
 * Decorative background video. The file only loads when the video comes near the viewport,
 * plays muted in a loop and pauses off screen. If the user prefers reduced motion it never
 * loads, so the poster (or the image underneath) stays. It fades in once it is playing.
 */
export function BackgroundVideo({ src, poster, className }: BackgroundVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    const sync = () => {
      if (visible && !reduce.matches) {
        setLoad(true);
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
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
      onLoadedData={(event) => {
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) event.currentTarget.play().catch(() => {});
      }}
      onPlaying={() => setPlaying(true)}
      className={cx(
        "absolute inset-0 size-full object-cover transition-opacity",
        !poster && (playing ? "opacity-100" : "opacity-0"),
        className,
      )}
    >
      {load ? <source src={src} type="video/mp4" /> : null}
    </video>
  );
}
