import type { ElementType, HTMLAttributes } from "react";
import { cx } from "@/lib/cx";

type EyebrowProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
};

/**
 * Small uppercase label above a heading. Brand on light backgrounds;
 * taupe inside a brand section (taupe on white/cream does not meet AA for text).
 */
export function Eyebrow({ as: Tag = "p", className, ...props }: EyebrowProps) {
  return (
    <Tag
      className={cx(
        "font-sans text-eyebrow font-medium uppercase tracking-eyebrow text-brand",
        "in-data-[tone=brand]:text-taupe",
        className,
      )}
      {...props}
    />
  );
}
