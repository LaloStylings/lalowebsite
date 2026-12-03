import type { ElementType, HTMLAttributes } from "react";
import { cx } from "@/lib/cx";

type ContainerProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
};

/** Centers content at the 1280px max width with the responsive side gutter (24px / 40px). */
export function Container({ as: Tag = "div", className, ...props }: ContainerProps) {
  return <Tag className={cx("mx-auto w-full max-w-content px-gutter", className)} {...props} />;
}
