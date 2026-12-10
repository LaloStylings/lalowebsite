import type Lenis from "lenis";

/*
 * Shared handle on the site's Lenis instance (created by <SmoothScroll />, only on devices with a
 * mouse or trackpad). Panels that lock the page scroll pause it while they are open.
 */

let instance: Lenis | null = null;
let locks = 0;

export function setSmoothScroll(lenis: Lenis | null) {
  instance = lenis;
  if (lenis && locks > 0) lenis.stop();
}

/** Pauses smooth scrolling (e.g. while a panel locks the page). Call the returned function to release it. */
export function lockSmoothScroll(): () => void {
  locks += 1;
  instance?.stop();
  let released = false;
  return () => {
    if (released) return;
    released = true;
    locks = Math.max(0, locks - 1);
    if (locks === 0) instance?.start();
  };
}
