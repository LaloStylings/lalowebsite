import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "@/lib/cx";

export type ButtonVariant = "primary" | "secondary" | "on-image" | "link";

const base = cx(
  "inline-flex h-control items-center justify-center gap-3",
  "font-sans text-button font-medium uppercase tracking-button whitespace-nowrap",
  "transition-colors",
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-taupe",
  "disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
);

const variants: Record<ButtonVariant, string> = {
  // Solid brand: the main call to action. Inside a brand section it inverts to cream.
  primary: cx(
    "border border-brand bg-brand px-8 text-cream hover:border-ink hover:bg-ink",
    "in-data-[tone=brand]:border-cream in-data-[tone=brand]:bg-cream in-data-[tone=brand]:text-brand",
    "in-data-[tone=brand]:hover:border-white in-data-[tone=brand]:hover:bg-white",
  ),
  // Outline brand: secondary action. Inside a brand section the outline turns cream.
  secondary: cx(
    "border border-brand bg-transparent px-8 text-brand hover:bg-brand hover:text-cream",
    "in-data-[tone=brand]:border-cream in-data-[tone=brand]:text-cream",
    "in-data-[tone=brand]:hover:bg-cream in-data-[tone=brand]:hover:text-brand",
  ),
  // Outline cream: for photos and brand-colored sections.
  "on-image": "border border-cream bg-transparent px-8 text-cream hover:bg-cream hover:text-brand",
  // Text link with a fine underline; inherits the surrounding text color.
  link: "px-0 text-current underline decoration-1 underline-offset-6 hover:decoration-taupe",
};

type CommonProps = {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
};

type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children" | "href"> & {
    href: string;
  };

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

export type ButtonProps = ButtonAsLink | ButtonAsButton;

/** Internal routes go through next/link; external, mailto, tel and hash links use a plain anchor. */
function isExternal(href: string) {
  return /^(https?:|mailto:|tel:|#)/.test(href);
}

type LinkRest = Omit<ButtonAsLink, keyof CommonProps>;
type ButtonRest = Omit<ButtonAsButton, keyof CommonProps>;

export function Button({ variant = "primary", className, children, ...rest }: ButtonProps) {
  const classes = cx(base, variants[variant], className);

  if (rest.href !== undefined) {
    const { href, ...anchorProps } = rest as LinkRest;
    if (isExternal(href)) {
      return (
        <a href={href} className={classes} {...anchorProps}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const { type = "button", ...buttonProps } = rest as ButtonRest;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
