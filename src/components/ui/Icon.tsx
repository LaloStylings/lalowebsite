import type { SVGProps } from "react";
import { cx } from "@/lib/cx";

export type IconName =
  | "user"
  | "heart"
  | "bag"
  | "menu"
  | "close"
  | "chevron-left"
  | "chevron-right"
  | "chevron-down"
  | "arrow-right"
  | "phone"
  | "search"
  | "plus"
  | "minus"
  | "filter"
  | "shipping"
  | "returns"
  | "certificate"
  | "handcrafted"
  | "usa"
  | "pin"
  | "mail"
  | "check"
  | "calendar"
  | "chat"
  | "instagram"
  | "facebook"
  | "tiktok"
  | "sparkle"
  | "concierge"
  | "ring"
  | "metal"
  | "gem"
  | "shape";

const paths: Record<IconName, React.ReactNode> = {
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
    </>
  ),
  heart: <path d="M12 20s-7.5-4.6-9.2-9.3C1.7 7.5 3.8 4 7.3 4c2 0 3.6 1.1 4.7 2.7C13.1 5.1 14.7 4 16.7 4c3.5 0 5.6 3.5 4.5 6.7C19.5 15.4 12 20 12 20Z" />,
  bag: (
    <>
      <path d="M5 8h14l-1 13H6L5 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </>
  ),
  menu: <path d="M3 7h18M3 12h18M3 17h18" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  "chevron-left": <path d="m15 5-7 7 7 7" />,
  "chevron-right": <path d="m9 5 7 7-7 7" />,
  "chevron-down": <path d="m5 9 7 7 7-7" />,
  "arrow-right": <path d="M4 12h16m-5-5 5 5-5 5" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  filter: <path d="M4 6h16M7 12h10M10 18h4" />,
  // Insured shipping: a parcel with a shield
  shipping: (
    <>
      <path d="M3 7.5 11 4l8 3.5v4" />
      <path d="M3 7.5v9L11 20" />
      <path d="M3 7.5 11 11l8-3.5" />
      <path d="M11 11v9" />
      <path d="M17.5 13.5 21 15v2.5c0 2-1.5 3.3-3.5 4-2-.7-3.5-2-3.5-4V15l3.5-1.5Z" />
    </>
  ),
  // Returns: a circular arrow
  returns: (
    <>
      <path d="M4 12a8 8 0 1 0 2.3-5.6" />
      <path d="M4 4v4.5h4.5" />
    </>
  ),
  // Certificate: a document with a seal
  certificate: (
    <>
      <path d="M5 3h10l4 4v8" />
      <path d="M5 3v18h7" />
      <path d="M8 8h6M8 11.5h8" />
      <circle cx="17" cy="16.5" r="2.5" />
      <path d="m15.5 18.5-.8 3 2.3-1 2.3 1-.8-3" />
    </>
  ),
  // Handcrafted: a faceted gemstone
  handcrafted: (
    <>
      <path d="M7 4h10l4 5-9 11L3 9l4-5Z" />
      <path d="M3 9h18M9.5 4 8 9l4 11 4-11-1.5-5" />
    </>
  ),
  // Made in the USA: a waving flag
  usa: (
    <>
      <path d="M5 21V4" />
      <path d="M5 5c3-1.5 5 1.5 8 0s4-1 6 0v8c-2-1-3-1.5-6 0s-5-1.5-8 0" />
      <path d="M5 8.5h4M5 11h4" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
    </>
  ),
  chat: <path d="M4 5h16v11H9.5L4 20V5Z" />,
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="0.6" />
    </>
  ),
  facebook: <path d="M13.5 21v-7.5h2.8l.4-3.2h-3.2V8.4c0-.9.3-1.6 1.6-1.6h1.7V4a21 21 0 0 0-2.5-.1c-2.5 0-4.1 1.5-4.1 4.2v2.3H7.5v3.2h2.7V21" />,
  tiktok: <path d="M13.5 3.5v11a3.5 3.5 0 1 1-3.5-3.5M13.5 3.5c.4 2.6 2.3 4.5 5 4.8" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" />
      <path d="m3 6 9 7 9-7" />
    </>
  ),
  phone: (
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  ),
  /** Four-point sparkle; at small sizes pass fill="currentColor". */
  sparkle: <path d="M12 3c.7 4.6 2.6 7.3 8 9-5.4 1.7-7.3 4.4-8 9-.7-4.6-2.6-7.3-8-9 5.4-1.7 7.3-4.4 8-9Z" />,
  /** Service bell (client care). */
  concierge: (
    <>
      <path d="M2.5 19.5h19" />
      <path d="M4 17a8 8 0 0 1 16 0v.5H4V17Z" />
      <path d="M12 9V6.5M10.5 6.5h3" />
    </>
  ),
  /** Ring with a stone (piece type filter). */
  ring: (
    <>
      <circle cx="12" cy="14.5" r="6" />
      <path d="M12 8.5 9.5 6l2.5-2.5L14.5 6 12 8.5Z" />
    </>
  ),
  /** Ingot (metal filter). */
  metal: (
    <>
      <path d="M2.5 18h19l-3-7.5h-13l-3 7.5Z" />
      <path d="M5.5 10.5 7.5 6h9l2 4.5" />
    </>
  ),
  /** Faceted gemstone (gemstone filter). */
  gem: (
    <>
      <path d="M6.5 4h11L21 9l-9 11L3 9l3.5-5Z" />
      <path d="M3 9h18M12 20 8.5 9l1.5-5M12 20l3.5-11L14 4" />
    </>
  ),
  /** A square and a circle (center shape filter). */
  shape: (
    <>
      <rect x="3.5" y="9.5" width="10" height="10" />
      <circle cx="15" cy="9" r="5.5" />
    </>
  ),
};

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName;
  /** Accessible label. Without it the icon is decorative (aria-hidden). */
  label?: string;
};

/** True when the classes set a size for every breakpoint ("size-4", not only "md:size-6"). */
const hasBaseSize = (className?: string) => /(?:^|\s)!?size-/.test(className ?? "");

/**
 * Thin line icon (1.25px stroke) in currentColor. 20px by default; a size-* class replaces it.
 * The default is added only without one, because in the generated CSS size-5 comes after the
 * smaller sizes and would win over size-4, size-3 and so on.
 */
export function Icon({ name, label, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
      className={cx(!hasBaseSize(className) && "size-5", "shrink-0", className)}
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
