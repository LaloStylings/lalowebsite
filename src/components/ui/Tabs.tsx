"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cx } from "@/lib/cx";

export type TabItem = {
  /** Also used as the URL hash (#id) that selects the tab. */
  id: string;
  label: string;
  content: ReactNode;
};

type TabsProps = {
  items: TabItem[];
  /** Accessible name for the tab list. */
  label: string;
  className?: string;
};

/**
 * WAI-ARIA tabs: arrow keys, Home and End move between tabs.
 * The URL hash selects a tab (case-insensitive), so /legals#shipping opens "Shipping".
 */
export function Tabs({ items, label, className }: TabsProps) {
  const baseId = useId();
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const selectFromHash = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1)).toLowerCase();
      const index = items.findIndex((item) => item.id.toLowerCase() === hash);
      if (index >= 0) setActive(index);
    };
    selectFromHash();
    window.addEventListener("hashchange", selectFromHash);
    return () => window.removeEventListener("hashchange", selectFromHash);
  }, [items]);

  const select = (index: number) => {
    setActive(index);
    tabRefs.current[index]?.focus();
    history.replaceState(null, "", `#${items[index].id}`);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const last = items.length - 1;
    const next =
      event.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : event.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : null;
    if (next === null) return;
    event.preventDefault();
    select(next);
  };

  return (
    <div className={className}>
      <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="flex flex-wrap border-b border-line">
        {items.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-controls={`${baseId}-panel-${item.id}`}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(index)}
              className={cx(
                "-mb-px border-b-2 px-5 py-4 text-left text-button font-medium uppercase tracking-button transition-colors",
                "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-taupe",
                selected ? "border-brand text-brand" : "border-transparent text-ink-muted hover:text-ink",
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {items.map((item, index) => (
        <div
          key={item.id}
          id={`${baseId}-panel-${item.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${item.id}`}
          hidden={index !== active}
          tabIndex={0}
          className="pt-10 focus-visible:outline-2 focus-visible:outline-taupe"
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
