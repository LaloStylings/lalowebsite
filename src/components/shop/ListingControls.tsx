"use client";

import { useRouter } from "next/navigation";
import { useId } from "react";
import { Button, Icon } from "@/components/ui";
import { listingHref, sortOptions, type SortValue } from "@/lib/listing";
import type { ProductFilterGroup } from "@/lib/shopify";

/** Sort dropdown; changing it reloads the listing (keeping the active filters). */
export function SortSelect({ basePath, sort, filters }: { basePath: string; sort: SortValue; filters: string[] }) {
  const router = useRouter();
  const id = useId();
  return (
    <div className="flex items-center gap-3">
      <label htmlFor={id} className="sr-only">
        Sort products
      </label>
      <select
        id={id}
        value={sort}
        onChange={(event) => router.push(listingHref(basePath, { sort: event.target.value as SortValue, filters }))}
        className="h-control rounded-input border border-ink-muted bg-white pr-10 pl-4 text-small text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

/**
 * "Filter By:" sidebar built from the filters configured in Shopify (Search & Discovery).
 * Each group is a dropdown of checkboxes; ticking one applies it right away.
 */
export function FilterForm({
  basePath,
  sort,
  groups,
  active,
}: {
  basePath: string;
  sort: SortValue;
  groups: ProductFilterGroup[];
  active: string[];
}) {
  const router = useRouter();
  const lists = groups.filter((group) => group.type === "LIST" && group.values.length > 0);
  if (lists.length === 0) return null;

  const toggle = (input: string, checked: boolean) => {
    const next = checked ? [...active, input] : active.filter((value) => value !== input);
    router.push(listingHref(basePath, { sort, filters: next }));
  };

  return (
    <div>
      <p className="text-small font-medium text-ink-muted">Filter By:</p>
      <div className="mt-5 space-y-5 border-t border-line pt-5">
        {lists.map((group) => (
          <details key={group.id} className="group" open={group.values.some((v) => active.includes(v.input))}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-small font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe [&::-webkit-details-marker]:hidden">
              {group.label}
              <Icon name="chevron-down" className="size-4 transition-transform group-open:rotate-180" />
            </summary>
            <fieldset className="mt-3 space-y-2">
              <legend className="sr-only">{group.label}</legend>
              {group.values.map((value) => (
                <label key={value.id} className="flex cursor-pointer items-center gap-3 text-small">
                  <input
                    type="checkbox"
                    checked={active.includes(value.input)}
                    onChange={(event) => toggle(value.input, event.target.checked)}
                    className="size-4 accent-brand"
                  />
                  {value.label} <span className="text-ink-muted">({value.count})</span>
                </label>
              ))}
            </fieldset>
          </details>
        ))}
      </div>
      {active.length > 0 ? (
        <Button href={listingHref(basePath, { sort, filters: [] })} variant="link" className="mt-4">
          Remove filters
        </Button>
      ) : null}
    </div>
  );
}
