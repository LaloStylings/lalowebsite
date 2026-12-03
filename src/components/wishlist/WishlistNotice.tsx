"use client";

import { useEffect, useState } from "react";
import { Link, useI18n } from "@/i18n/client";
import { cx } from "@/lib/cx";
import { useWishlistNotice } from "@/lib/wishlist";

const VISIBLE_MS = 4000;

/** Small notice after saving a piece: "Saved to your wishlist · View". Announced politely. */
export function WishlistNotice() {
  const { dict } = useI18n();
  const count = useWishlistNotice();
  const [hiddenAt, setHiddenAt] = useState(0);
  const visible = count > 0 && hiddenAt !== count;

  useEffect(() => {
    if (!count) return;
    const timer = window.setTimeout(() => setHiddenAt(count), VISIBLE_MS);
    return () => window.clearTimeout(timer);
  }, [count]);

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-gutter">
      <p
        className={cx(
          "flex items-center gap-4 bg-ink px-5 py-3 text-small text-cream transition-opacity",
          visible ? "pointer-events-auto opacity-100" : "opacity-0",
        )}
      >
        {visible ? (
          <>
            {dict.wishlist.saved}
            <Link
              href="/wishlist"
              onClick={() => setHiddenAt(count)}
              className="font-medium uppercase tracking-button underline decoration-1 underline-offset-4 hover:text-taupe focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe"
            >
              {dict.wishlist.view}
            </Link>
          </>
        ) : null}
      </p>
    </div>
  );
}
