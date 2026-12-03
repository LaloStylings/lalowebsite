"use client";

import { Dialog, Heading } from "@/components/ui";
import { CartContents } from "./CartContents";
import { useCart } from "./CartProvider";

/** Side drawer with the cart; opens after "Add to Cart" and from the header cart icon. */
export function CartDrawer() {
  const { drawerOpen, closeDrawer, count } = useCart();
  return (
    <Dialog open={drawerOpen} onClose={closeDrawer} label="Cart" size="right">
      <div className="flex min-h-dvh flex-col px-6 pt-6 pb-8">
        <Heading level={2} size="h3" className="pr-14">
          Your Cart {count > 0 ? <span className="font-sans text-small text-ink-muted">({count})</span> : null}
        </Heading>
        <div className="mt-6 flex flex-1 flex-col">
          <CartContents onNavigate={closeDrawer} />
        </div>
      </div>
    </Dialog>
  );
}
