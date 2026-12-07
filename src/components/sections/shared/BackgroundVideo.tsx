"use client";

import { useEffect, useRef, useState } from "react";
import { cx } from "@/lib/cx";

type VideoSource = {
  src: string;
  type: string;
  /** Media query for this file; the browser plays the first source it can use. */
  media?: string;
};

type BackgroundVideoProps = {
  /** One mp4, or several sources in priority order (e.g. a mobile cut, then webm, then mp4). */
  src: string | VideoSource[];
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
  const sources = typeof src === "string" ? [{ src, type: "video/mp4" }] : src;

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
      {load ? sources.map((source) => <source key={source.src} src={source.src} type={source.type} media={source.media} />) : null}
    </video>
  );
}
