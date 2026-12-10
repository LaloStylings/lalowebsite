"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";
import { setSmoothScroll } from "@/lib/smoothScroll";

/** Smooth, slightly long ease-out: fast start, soft landing. */
const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - 2 ** (-10 * t));

/**
 * Smooth wheel scrolling for the whole site (Lenis), started once from the root layout.
 * Only on devices with a mouse or trackpad (touch keeps native scrolling) and never with
 * prefers-reduced-motion. Panels with their own scroll carry data-lenis-prevent; panels that
 * lock the page pause it through lockSmoothScroll(). Anchor jumps and the scroll to the top on
 * navigation stay native: Lenis follows the page position after them.
 */
export function SmoothScroll() {
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: easeOutExpo,
      autoRaf: true,
      // A click on a link to another page stops any glide still running, so the new page starts at the top.
      stopInertiaOnNavigate: true,
    });
    setSmoothScroll(lenis);

    // Back/forward: the browser restores the position; Lenis drops any glide and follows it.
    const onPopState = () => lenis.reset();
    window.addEventListener("popstate", onPopState);

    return () => {
      window.removeEventListener("popstate", onPopState);
      setSmoothScroll(null);
      lenis.destroy();
    };
  }, []);

  return null;
}
