"use client";

import { useId, useMemo, useState, useSyncExternalStore } from "react";
import { Button, Dialog, Heading, Icon } from "@/components/ui";
import { useI18n } from "@/i18n/client";
import { fmt } from "@/i18n/format";
import {
  applySelection,
  applySort,
  emptySelection,
  facetDefs,
  facetValues,
  parseQuery,
  sortOptions,
  toQuery,
  type FacetKey,
  type Selection,
  type SortValue,
} from "@/lib/facets";
import type { ProductSummary } from "@/lib/shopify/types";
import { ProductCard } from "./ProductCard";

const PAGE = 12;
const URL_EVENT = "listing:urlchange";

/** The query string as an external store, so filters live in the URL (shareable) without effects. */
function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(URL_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(URL_EVENT, onChange);
  };
}
const getSearch = () => window.location.search;
// On the server every product is listed unfiltered (good for search engines); filters apply after hydration.
const getServerSearch = () => "";

function FilterPanel({
  facets,
  selection,
  onToggle,
  onClear,
}: {
  facets: ReturnType<typeof facetValues>;
  selection: Selection;
  onToggle: (key: FacetKey, value: string) => void;
  onClear: () => void;
}) {
  const { dict } = useI18n();
  const active = Object.values(selection).some((values) => values.length);
  const groups = facetDefs.filter((def) => facets[def.key].length > 0);
  if (groups.length === 0) return <p className="text-small text-ink-muted">{dict.listing.noFilters}</p>;
  return (
    <div className="space-y-8">
      {groups.map((def) => (
        <fieldset key={def.key}>
          <legend className="text-eyebrow font-medium uppercase tracking-eyebrow text-ink-muted">{dict.listing.facets[def.key]}</legend>
          <ul className="mt-4 space-y-3">
            {facets[def.key].map(({ value, count }) => (
              <li key={value}>
                <label className="flex cursor-pointer items-center gap-3 text-small">
                  <input
                    type="checkbox"
                    checked={selection[def.key].includes(value)}
                    onChange={() => onToggle(def.key, value)}
                    className="size-4 accent-brand"
                  />
                  <span>
                    {value} <span className="text-ink-muted">({count})</span>
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </fieldset>
      ))}
      {active ? (
        <Button variant="link" onClick={onClear}>
          {dict.listing.clearFilters}
        </Button>
      ) : null}
    </div>
  );
}

/**
 * Collection grid with filters (gemstone, center shape, metal), sort and "Load more".
 * The full product list is rendered on the server; filters run in the browser and
 * are kept in the URL so a filtered view can be shared.
 */
export function CollectionBrowser({ products, defaultSort = "newest" }: { products: ProductSummary[]; defaultSort?: SortValue }) {
  const { dict } = useI18n();
  const t = dict.listing;
  const sortId = useId();
  const search = useSyncExternalStore(subscribe, getSearch, getServerSearch);
  const { selection, sort } = useMemo(() => parseQuery(search, defaultSort), [search, defaultSort]);
  // "Relevance" is only offered where there is a relevance order (search results).
  const sorts = sortOptions.filter((o) => o.value !== "relevance" || defaultSort === "relevance");
  const [visible, setVisible] = useState(PAGE);
  const [drawer, setDrawer] = useState(false);

  const update = (nextSelection: Selection, nextSort: SortValue) => {
    setVisible(PAGE);
    const query = toQuery(nextSelection, nextSort, defaultSort, new URLSearchParams(window.location.search));
    history.replaceState(null, "", `${window.location.pathname}${query}`);
    window.dispatchEvent(new Event(URL_EVENT));
  };

  const toggle = (key: FacetKey, value: string) => {
    const current = selection[key];
    update({ ...selection, [key]: current.includes(value) ? current.filter((v) => v !== value) : [...current, value] }, sort);
  };

  const facets = useMemo(() => facetValues(products), [products]);
  const results = useMemo(() => applySort(applySelection(products, selection), sort), [products, selection, sort]);
  const activeCount = Object.values(selection).reduce((sum, values) => sum + values.length, 0);
  const hasFilters = facetDefs.some((def) => facets[def.key].length > 0);
  const shown = results.slice(0, visible);

  const panel = (
    <FilterPanel facets={facets} selection={selection} onToggle={toggle} onClear={() => update(emptySelection(), sort)} />
  );

  return (
    <div className={hasFilters ? "grid gap-10 lg:grid-cols-4" : undefined}>
      {hasFilters ? (
        <aside aria-label={t.filters} className="hidden lg:block">
          {panel}
        </aside>
      ) : null}

      <div className={hasFilters ? "lg:col-span-3" : undefined}>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
          <p className="text-small text-ink-muted" aria-live="polite">
            {activeCount ? fmt(t.filteredCount, { shown: results.length, total: products.length }) : ""}
          </p>
          <div className="flex items-center gap-3">
            {hasFilters ? (
              <Button variant="secondary" size="compact" onClick={() => setDrawer(true)} className="lg:hidden">
                <Icon name="filter" className="size-4" />
                {activeCount ? fmt(t.filterCount, { count: activeCount }) : t.filter}
              </Button>
            ) : null}
            <label htmlFor={sortId} className="sr-only">
              {t.sortBy}
            </label>
            <select
              id={sortId}
              value={sort}
              onChange={(event) => update(selection, event.target.value as SortValue)}
              className="h-control-sm rounded-input border border-ink-muted bg-white pr-8 pl-3 text-small text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe"
            >
              {sorts.map((option) => (
                <option key={option.value} value={option.value}>
                  {t.sort[option.value]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {results.length === 0 ? (
          <div className="py-16 text-center">
            <p>{t.noMatches}</p>
            <Button variant="link" onClick={() => update(emptySelection(), sort)} className="mt-4">
              {t.clearFilters}
            </Button>
          </div>
        ) : (
          <>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-12 lg:grid-cols-3">
              {shown.map((product, index) => (
                <li key={product.id}>
                  <ProductCard
                    product={product}
                    priority={index < 2}
                    hideDescriptionOnMobile
                    sizes={hasFilters ? "(min-width: 1280px) 300px, (min-width: 1024px) 24vw, 50vw" : "(min-width: 1280px) 400px, (min-width: 1024px) 32vw, 50vw"}
                  />
                </li>
              ))}
            </ul>
            {visible < results.length ? (
              <div className="mt-12 flex flex-col items-center gap-3">
                <p className="text-small text-ink-muted">
                  {fmt(t.showing, { shown: shown.length, total: results.length })}
                </p>
                <Button variant="secondary" onClick={() => setVisible((v) => v + PAGE)}>
                  {t.loadMore}
                </Button>
              </div>
            ) : null}
          </>
        )}
      </div>

      {hasFilters ? (
        <Dialog open={drawer} onClose={() => setDrawer(false)} label={t.filters} size="left">
          <div className="flex min-h-dvh flex-col px-6 pt-6 pb-8">
            <Heading level={2} size="h3">
              {t.filter}
            </Heading>
            <div className="mt-8 flex-1">{panel}</div>
            <Button onClick={() => setDrawer(false)} className="mt-8 w-full">
              {fmt(t.showResults, { count: results.length, pieces: results.length === 1 ? dict.common.piece : dict.common.pieces })}
            </Button>
          </div>
        </Dialog>
      ) : null}
    </div>
  );
}
