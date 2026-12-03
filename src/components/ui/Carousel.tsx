"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useI18n } from "@/i18n/client";
import { fmt } from "@/i18n/format";
import { cx } from "@/lib/cx";
import { Icon } from "./Icon";

type CarouselProps = {
  /** Accessible name, e.g. "New arrivals". */
  label: string;
  children: ReactNode;
  /** Width of each slide, as utility classes (e.g. "w-full" or "w-4/5 md:w-1/3 lg:w-1/5"). */
  slideClassName?: string;
  /** Gap between slides, as a utility class. */
  gapClassName?: string;
  /** Milliseconds between automatic slides. Off by default; never runs with prefers-reduced-motion. */
  autoplay?: number;
  /** Arrow placement: over the slides (hero) or below them. */
  controls?: "overlay" | "below";
  /** Color of the arrows. */
  tone?: "dark" | "light";
  className?: string;
};

/**
 * Lightweight carousel on CSS scroll-snap: swipe/scroll natively, arrow buttons
 * for pointer and keyboard users. Autoplay pauses on hover and focus, and is off
 * when the user prefers reduced motion.
 */
export function Carousel({
  label,
  children,
  slideClassName = "w-full",
  gapClassName = "gap-0",
  autoplay,
  controls = "below",
  tone = "dark",
  className,
}: CarouselProps) {
  const { dict } = useI18n();
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const slides = Children.toArray(children);
  const loop = Boolean(autoplay);

  const updateEdges = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setAtStart(track.scrollLeft <= 1);
    setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 1);
  }, []);

  const step = useCallback(
    (direction: 1 | -1) => {
      const track = trackRef.current;
      if (!track) return;
      const slide = track.firstElementChild as HTMLElement | null;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const amount = (slide?.offsetWidth ?? track.clientWidth) + gap;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const behavior = reduce ? "auto" : "smooth";
      const lastLeft = track.scrollWidth - track.clientWidth;
      if (loop && direction === 1 && track.scrollLeft >= lastLeft - 1) track.scrollTo({ left: 0, behavior });
      else if (loop && direction === -1 && track.scrollLeft <= 1) track.scrollTo({ left: lastLeft, behavior });
      else track.scrollBy({ left: direction * amount, behavior });
    },
    [loop],
  );

  useEffect(() => {
    updateEdges();
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(updateEdges);
    observer.observe(track);
    return () => observer.disconnect();
  }, [updateEdges]);

  useEffect(() => {
    if (!autoplay || paused || slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => step(1), autoplay);
    return () => window.clearInterval(timer);
  }, [autoplay, paused, slides.length, step]);

  const arrow = cx(
    "inline-flex size-control items-center justify-center border transition-colors disabled:cursor-not-allowed disabled:opacity-40",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe",
    tone === "light"
      ? "border-cream text-cream not-disabled:hover:bg-cream not-disabled:hover:text-brand"
      : "border-brand text-brand not-disabled:hover:bg-brand not-disabled:hover:text-cream",
  );

  const buttons = slides.length > 1 && (
    <div
      className={cx(
        "flex gap-3",
        controls === "overlay" ? "absolute right-gutter bottom-6 z-10" : "mt-8 justify-end px-gutter",
      )}
    >
      <button type="button" className={arrow} onClick={() => step(-1)} disabled={!loop && atStart}>
        <Icon name="chevron-left" label={dict.common.previousSlide} />
      </button>
      <button type="button" className={arrow} onClick={() => step(1)} disabled={!loop && atEnd}>
        <Icon name="chevron-right" label={dict.common.nextSlide} />
      </button>
    </div>
  );

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className={cx("relative", className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        ref={trackRef}
        onScroll={updateEdges}
        className={cx(
          "flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain no-scrollbar",
          gapClassName,
        )}
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            role="group"
            aria-roledescription="slide"
            aria-label={fmt(dict.common.slideOf, { n: index + 1, total: slides.length })}
            className={cx("shrink-0 snap-start", slideClassName)}
          >
            {slide}
          </div>
        ))}
      </div>
      {buttons}
    </div>
  );
}
