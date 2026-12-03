import type { HTMLAttributes } from "react";
import { cx } from "@/lib/cx";

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type HeadingSize = "display" | "h1" | "h2" | "h3" | "h4";

const sizes: Record<HeadingSize, string> = {
  display: "text-display font-light",
  h1: "text-h1 font-light",
  h2: "text-h2 font-light",
  h3: "text-h3 font-normal",
  h4: "text-h4 font-normal",
};

const defaultSize: Record<HeadingLevel, HeadingSize> = {
  1: "h1",
  2: "h2",
  3: "h3",
  4: "h4",
  5: "h4",
  6: "h4",
};

type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  /** Semantic level: which <hN> element is rendered. */
  level: HeadingLevel;
  /** Visual size, independent of the level. Defaults to the size matching the level. */
  size?: HeadingSize;
};

/** Cormorant Unicase, always uppercase. Brand on light backgrounds, cream inside a brand section. */
export function Heading({ level, size, className, ...props }: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      className={cx(
        "font-display uppercase tracking-heading text-balance text-brand",
        "in-data-[tone=brand]:text-cream",
        sizes[size ?? defaultSize[level]],
        className,
      )}
      {...props}
    />
  );
}
