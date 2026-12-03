"use client";

import { useEffect } from "react";
import { trackSearch } from "./SearchDialog";

/** Records a "search" event in Google Tag Manager's dataLayer when a results page is shown. */
export function SearchTracker({ term }: { term: string }) {
  useEffect(() => {
    trackSearch(term);
  }, [term]);
  return null;
}
