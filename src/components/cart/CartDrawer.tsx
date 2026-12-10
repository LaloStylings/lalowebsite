"use client";

import { useEffect, useRef } from "react";
import { Dialog, Heading } from "@/components/ui";
import { useI18n } from "@/i18n/client";
import { pushCartEvent } from "@/lib/analytics";
import { CartContents } from "./CartContents";
import { useCart } from "./CartProvider";

/** Side drawer with the cart; opens after "Add to Cart" and from the header cart icon. */
export function CartDrawer() {
  const { drawerOpen, closeDrawer, count, cart } = useCart();
  const { dict } = useI18n();
  // view_cart once per opening, as soon as the cart has lines.
  const viewSent = useRef(false);
  useEffect(() => {
    if (!drawerOpen) viewSent.current = false;
    else if (!viewSent.current && cart?.lines.length) {
      viewSent.current = true;
      pushCartEvent("view_cart", cart);
    }
  }, [drawerOpen, cart]);
  return (
    <Dialog open={drawerOpen} onClose={closeDrawer} label={dict.cart.label} size="right">
      <div className="flex min-h-dvh flex-col px-6 pt-6 pb-8">
        <Heading level={2} size="h3" className="pr-14">
          {dict.cart.title} {count > 0 ? <span className="font-sans text-small text-ink-muted">({count})</span> : null}
        </Heading>
        <div className="mt-6 flex flex-1 flex-col">
          <CartContents onNavigate={closeDrawer} />
        </div>
      </div>
    </Dialog>
  );
}
