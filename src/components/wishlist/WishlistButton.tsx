"use client";

import { Icon } from "@/components/ui";
import { useI18n } from "@/i18n/client";
import { cx } from "@/lib/cx";
import { addToWishlist, removeFromWishlist, useWishlist, type WishlistPrice } from "@/lib/wishlist";

type WishlistButtonProps = {
  handle: string;
  /** Product name, for the accessible label context. */
  title: string;
  price: WishlistPrice;
  /** "card": round-free icon on the product photo; "square": secondary square button (product page). */
  variant?: "card" | "square";
  className?: string;
};

/** Heart toggle: saves or removes a piece from the wishlist (aria-pressed, filled in brand when saved). */
export function WishlistButton({ handle, title, price, variant = "card", className }: WishlistButtonProps) {
  const { dict } = useI18n();
  const saved = useWishlist().includes(handle);
  const label = saved ? dict.wishlist.remove : dict.wishlist.add;

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={`${label}: ${title}`}
      title={label}
      onClick={() => (saved ? removeFromWishlist(handle, price) : addToWishlist(handle, price))}
      className={cx(
        "inline-flex items-center justify-center text-brand transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe",
        variant === "card" && "size-control-sm bg-white/90 hover:bg-white",
        variant === "square" && "size-control shrink-0 border border-brand hover:bg-cream",
        className,
      )}
    >
      <Icon name="heart" fill={saved ? "currentColor" : "none"} className="size-5" />
    </button>
  );
}
