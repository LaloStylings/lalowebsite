"use client";

import { Children, useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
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
  /** Extra classes for the track, e.g. vertical padding so hovered slides are not clipped. */
  trackClassName?: string;
  /** Milliseconds between automatic slides. Off by default; never runs with prefers-reduced-motion. */
  autoplay?: number;
  /**
   * Arrow placement: over the slides (hero), below them, or "edge": round white buttons floating
   * on the left and right edges, at the height of the element marked data-carousel-media.
   */
  controls?: "overlay" | "below" | "edge";
  /** Track starts at the container's left edge and runs to the right edge of the screen. */
  bleed?: boolean;
  /** Color of the arrows ("overlay" and "below"). */
  tone?: "dark" | "light";
  className?: string;
};

/** Mouse travel (px) after which a press on the track becomes a drag and the click that follows is cancelled. */
const DRAG_THRESHOLD = 5;
/** Release speed (px per ms) above which a drag counts as a flick and moves one extra slide. */
const FLICK_SPEED = 0.5;

type Drag = {
  pointerId: number;
  startX: number;
  startY: number;
  startLeft: number;
  active: boolean;
  /** Recent pointer positions, for the release speed. */
  samples: { x: number; t: number }[];
};

/**
 * Lightweight carousel on CSS scroll-snap: swipe and trackpad scroll natively, the mouse drags the
 * track, arrow buttons for pointer and keyboard users. Autoplay pauses on hover and focus, and is off when the user prefers
 * reduced motion.
 */
export function Carousel({
  label,
  children,
  slideClassName = "w-full",
  gapClassName = "gap-0",
  trackClassName,
  autoplay,
  controls = "below",
  bleed,
  tone = "dark",
  className,
}: CarouselProps) {
  const { dict } = useI18n();
  const trackRef = useRef<HTMLDivElement>(null);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const [paused, setPaused] = useState(false);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [arrowTop, setArrowTop] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef<Drag | null>(null);
  const suppressClickRef = useRef(false);
  const slides = Children.toArray(children);
  const loop = Boolean(autoplay);
  const edge = controls === "edge";

  const updateEdges = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setAtStart(track.scrollLeft <= 1);
    setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 1);
    const media = track.querySelector<HTMLElement>("[data-carousel-media]");
    if (media) setArrowTop(media.getBoundingClientRect().top - track.getBoundingClientRect().top + media.offsetHeight / 2);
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
    // The slides too: their size sets the scroll width even when the track keeps its own size.
    const observer = new ResizeObserver(updateEdges);
    observer.observe(track);
    for (const slide of track.children) observer.observe(slide);
    return () => observer.disconnect();
  }, [updateEdges, slides.length]);

  // Edge arrows hide at the ends: keep keyboard focus on the arrow that is still there.
  useEffect(() => {
    if (!edge) return;
    if (atStart && document.activeElement === prevRef.current) nextRef.current?.focus();
    if (atEnd && document.activeElement === nextRef.current) prevRef.current?.focus();
  }, [edge, atStart, atEnd]);

  useEffect(() => {
    if (!autoplay || paused || dragging || slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => step(1), autoplay);
    return () => window.clearInterval(timer);
  }, [autoplay, paused, dragging, slides.length, step]);

  // Mouse drag. Touch and trackpads already scroll the track natively, so only pointerType "mouse"
  // is handled. The drag starts after DRAG_THRESHOLD px, so a plain click still reaches its card.
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (event.pointerType !== "mouse" || event.button !== 0 || !track) return;
    if (track.scrollWidth <= track.clientWidth + 1) return;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startLeft: track.scrollLeft,
      active: false,
      samples: [{ x: event.clientX, t: event.timeStamp }],
    };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const track = trackRef.current;
    if (!drag || !track || event.pointerId !== drag.pointerId) return;
    const dx = event.clientX - drag.startX;
    if (!drag.active) {
      if (Math.hypot(dx, event.clientY - drag.startY) <= DRAG_THRESHOLD) return;
      drag.active = true;
      // Captured only now: capturing on pointerdown would retarget a plain click to the track.
      track.setPointerCapture(event.pointerId);
      // Follow the cursor 1:1: no snapping and no smooth scrolling while the mouse holds the track.
      track.style.scrollSnapType = "none";
      track.style.scrollBehavior = "auto";
      window.getSelection()?.removeAllRanges();
      setDragging(true);
    }
    track.scrollLeft = drag.startLeft - dx;
    drag.samples.push({ x: event.clientX, t: event.timeStamp });
    if (drag.samples.length > 6) drag.samples.shift();
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const track = trackRef.current;
    if (!drag || !track || event.pointerId !== drag.pointerId) return;
    dragRef.current = null;
    if (!drag.active) return;
    if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);
    setDragging(false);

    // Cancel the click that follows the release, so letting go does not open a card or press a button.
    suppressClickRef.current = true;
    window.setTimeout(() => (suppressClickRef.current = false));

    // Release speed over the last ~100 ms, as scroll direction (dragging left scrolls forward).
    const recent = drag.samples.filter((sample) => event.timeStamp - sample.t < 100);
    const first = recent[0] ?? drag.samples[0];
    const elapsed = event.timeStamp - first.t;
    const speed = elapsed > 0 ? (first.x - event.clientX) / elapsed : 0;

    // Snap positions, then the nearest one, plus one more on a flick. The first slide snaps at 0 (the
    // scroll padding matches the leading padding), so each stop is the slide's distance from it.
    const max = track.scrollWidth - track.clientWidth;
    const firstLeft = track.firstElementChild?.getBoundingClientRect().left ?? 0;
    const stops = Array.from(track.children, (slide) =>
      Math.min(max, Math.max(0, slide.getBoundingClientRect().left - firstLeft)),
    );
    let index = 0;
    stops.forEach((stop, i) => {
      if (Math.abs(stop - track.scrollLeft) < Math.abs(stops[index] - track.scrollLeft)) index = i;
    });
    if (Math.abs(speed) > FLICK_SPEED) index = Math.min(stops.length - 1, Math.max(0, index + Math.sign(speed)));

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.style.scrollBehavior = "";
    track.scrollTo({ left: stops[index], behavior: reduce ? "auto" : "smooth" });
    // Snapping comes back once the glide ends (or right away if it did not move).
    const restoreSnap = () => {
      window.clearTimeout(fallback);
      track.removeEventListener("scrollend", restoreSnap);
      track.style.scrollSnapType = "";
    };
    const fallback = window.setTimeout(restoreSnap, reduce ? 0 : 700);
    track.addEventListener("scrollend", restoreSnap);
  };

  const arrow = cx(
    "inline-flex size-control items-center justify-center border transition-colors disabled:cursor-not-allowed disabled:opacity-40",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe",
    tone === "light"
      ? "border-cream text-cream not-disabled:hover:bg-cream not-disabled:hover:text-brand"
      : "border-brand text-brand not-disabled:hover:bg-brand not-disabled:hover:text-cream",
  );

  const edgeArrow = (hidden: boolean) =>
    cx(
      "absolute z-10 hidden size-control -translate-y-1/2 items-center justify-center rounded-full border border-taupe bg-white text-ink transition-[opacity,color] md:inline-flex",
      "hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe",
      hidden && "pointer-events-none opacity-0",
    );

  const buttons =
    slides.length < 2 ? null : edge ? (
      <>
        <button
          ref={prevRef}
          type="button"
          onClick={() => step(-1)}
          aria-hidden={atStart || undefined}
          tabIndex={atStart ? -1 : undefined}
          style={arrowTop === null ? undefined : { top: arrowTop }}
          className={cx(edgeArrow(atStart), bleed ? "left-bleed" : "left-2", arrowTop === null && "top-1/3")}
        >
          <Icon name="chevron-left" label={dict.common.previousSlide} className="size-5" />
        </button>
        <button
          ref={nextRef}
          type="button"
          onClick={() => step(1)}
          aria-hidden={atEnd || undefined}
          tabIndex={atEnd ? -1 : undefined}
          style={arrowTop === null ? undefined : { top: arrowTop }}
          className={cx(edgeArrow(atEnd), "right-gutter", arrowTop === null && "top-1/3")}
        >
          <Icon name="chevron-right" label={dict.common.nextSlide} className="size-5" />
        </button>
      </>
    ) : (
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
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        onDragStart={(event) => event.preventDefault()}
        data-lenis-prevent-horizontal
        onClickCapture={(event) => {
          if (!suppressClickRef.current) return;
          suppressClickRef.current = false;
          event.preventDefault();
          event.stopPropagation();
        }}
        className={cx(
          "flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain no-scrollbar",
          bleed && "pr-gutter pl-bleed scroll-pl-bleed",
          // Mouse: grab hand on the track itself; the cards (links) and their buttons keep the pointer.
          !(atStart && atEnd) && !dragging && "pointer-fine:cursor-grab",
          dragging && "cursor-grabbing select-none [&_*]:cursor-grabbing",
          gapClassName,
          trackClassName,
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
