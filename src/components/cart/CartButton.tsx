"use client";

import { Icon } from "@/components/ui";
import { useCart } from "./CartProvider";

/** Header cart icon with the live item count; opens the cart drawer. */
export function CartButton({ className }: { className?: string }) {
  const { count, openDrawer } = useCart();
  return (
    <button type="button" onClick={openDrawer} className={className} aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}>
      <Icon name="bag" />
      {count > 0 ? (
        <span
          aria-hidden="true"
          className="absolute top-1.5 right-0.5 inline-flex size-4 items-center justify-center bg-brand text-eyebrow text-cream"
        >
          {count}
        </span>
      ) : null}
    </button>
  );
}
