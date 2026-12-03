"use client";

import { Icon } from "@/components/ui";
import { useI18n } from "@/i18n/client";
import { fmt } from "@/i18n/format";
import { useCart } from "./CartProvider";

/** Header cart icon with the live item count; opens the cart drawer. */
export function CartButton({ className }: { className?: string }) {
  const { count, openDrawer } = useCart();
  const { dict } = useI18n();
  return (
    <button type="button" onClick={openDrawer} className={className} aria-label={count === 1 ? dict.cart.buttonLabelOne : fmt(dict.cart.buttonLabel, { count })}>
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
