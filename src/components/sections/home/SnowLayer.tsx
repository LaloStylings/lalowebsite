"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { SNOW_SEASON } from "@/lib/site";

// The canvas code loads only when it is going to run (not part of the initial bundle).
const Snowfall = dynamic(() => import("./Snowfall"), { ssr: false });

const subscribeReducedMotion = (onChange: () => void) => {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/** True in the snow season (visitor's local date) when motion is allowed. Always false on the server. */
function snowAllowed() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD, local time
  return today >= SNOW_SEASON.start && today <= SNOW_SEASON.end;
}

/** Seasonal snowfall over the home hero video, under the copy. Not mounted out of season or with reduced motion. */
export function SnowLayer() {
  const show = useSyncExternalStore(subscribeReducedMotion, snowAllowed, () => false);
  return show ? <Snowfall /> : null;
}
