import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { Icon } from "./Icon";

export type AccordionItem = {
  id: string;
  title: ReactNode;
  content: ReactNode;
};

type AccordionProps = {
  items: AccordionItem[];
  className?: string;
};

/**
 * Accordion on native <details>/<summary>: keyboard and screen-reader support
 * come from the browser, no JavaScript needed. All items start closed.
 */
export function Accordion({ items, className }: AccordionProps) {
  return (
    <div className={cx("border-t border-line", className)}>
      {items.map((item) => (
        <details key={item.id} id={item.id} className="group border-b border-line">
          <summary
            className={cx(
              "flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-medium",
              "transition-colors hover:text-brand [&::-webkit-details-marker]:hidden",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe",
            )}
          >
            <span>{item.title}</span>
            <Icon name="chevron-down" className="transition-transform group-open:rotate-180" />
          </summary>
          <div className="pb-6">{item.content}</div>
        </details>
      ))}
    </div>
  );
}
