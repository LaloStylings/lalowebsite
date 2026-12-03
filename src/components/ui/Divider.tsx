import type { HTMLAttributes } from "react";
import { cx } from "@/lib/cx";

type DividerProps = HTMLAttributes<HTMLHRElement> & {
  /** "full" spans its container; "short" is a 48px accent rule. */
  length?: "full" | "short";
  orientation?: "horizontal" | "vertical";
};

/** Thin 1px rule in the line color; taupe inside a brand section. Decorative unless given a role. */
export function Divider({ length = "full", orientation = "horizontal", className, ...props }: DividerProps) {
  const vertical = orientation === "vertical";
  return (
    <hr
      aria-orientation={vertical ? "vertical" : undefined}
      className={cx(
        "m-0 border-0 bg-line in-data-[tone=brand]:bg-taupe",
        vertical ? "h-full w-px self-stretch" : cx("h-px", length === "short" ? "w-12" : "w-full"),
        className,
      )}
      {...props}
    />
  );
}
