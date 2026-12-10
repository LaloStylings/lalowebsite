"use client";

import Image from "next/image";
import { useEffect, useId, useMemo, useState, useSyncExternalStore, type CSSProperties, type FormEvent } from "react";
import { Button, Dialog, Heading, Icon } from "@/components/ui";
import { useI18n } from "@/i18n/client";
import { fmt } from "@/i18n/format";
import { cx } from "@/lib/cx";
import { editorialLayout, type DesktopTile } from "@/lib/editorialGrid";
import {
  applySelection,
  applySort,
  emptySelection,
  facetDefs,
  facetValues,
  noListingFilters,
  noPrice,
  parseQuery,
  priceBounds,
  sortOptions,
  toQuery,
  type FacetKey,
  type ListingFilters,
  type PriceSelection,
  type Selection,
  type SortValue,
} from "@/lib/facets";
import { formatPrice } from "@/lib/shopify/format";
import type { Image as ShopifyImage, ProductSummary } from "@/lib/shopify/types";
import { ProductCard } from "./ProductCard";

const PAGE = 12;
const URL_EVENT = "listing:urlchange";
/** Quick dropdowns open as a popover from md up, as a bottom sheet below. */
const DESKTOP = "(min-width: 48rem)";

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

function subscribeDesktop(onChange: () => void) {
  const query = window.matchMedia(DESKTOP);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe";
const legendClass = "text-eyebrow font-medium uppercase tracking-eyebrow text-ink-muted";

type FacetValues = ReturnType<typeof facetValues>;

/** Editorial grid tiles on desktop (lg): inline 2×2 on the left or right, or a leftover photo at the end. Mobile: full width, 4:5. */
const tileClass: Record<DesktopTile, string> = {
  left: "lg:col-span-2 lg:col-start-1 lg:row-span-2 lg:aspect-auto",
  right: "lg:col-span-2 lg:col-start-3 lg:row-span-2 lg:aspect-auto",
  half: "lg:col-span-2",
  wide: "lg:col-span-4 lg:aspect-video",
};
/** Desktop order of an editorial grid item (the DOM follows the mobile order). */
const desktopOrder = (order: number) => ({ "--lo": order }) as CSSProperties;

/** Checkboxes of one facet, each with its count; a change applies at once. */
function FacetOptions({
  values,
  selected,
  onToggle,
}: {
  values: { value: string; count: number }[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <ul className="space-y-3">
      {values.map(({ value, count }) => (
        <li key={value}>
          <label className="flex cursor-pointer items-center gap-3 text-small">
            <input type="checkbox" checked={selected.includes(value)} onChange={() => onToggle(value)} className="size-4 accent-brand" />
            <span>
              {value} <span className="text-ink-muted">({count})</span>
            </span>
          </label>
        </li>
      ))}
    </ul>
  );
}

/** Minimum and maximum price, applied with Enter, the Apply button or on leaving a field. */
function PriceFields({
  bounds,
  price,
  currency,
  onApply,
}: {
  bounds: { min: number; max: number };
  price: PriceSelection;
  currency: string;
  onApply: (price: PriceSelection) => void;
}) {
  const { dict } = useI18n();
  const t = dict.listing;
  const id = useId();
  const [min, setMin] = useState(price.min?.toString() ?? "");
  const [max, setMax] = useState(price.max?.toString() ?? "");
  // When the range changes elsewhere (a chip, "Clear all", or this form's own normalizing), the
  // fields follow it. Adjusted during render instead of remounting, so focus stays in the field.
  const [applied, setApplied] = useState(price);
  if (applied.min !== price.min || applied.max !== price.max) {
    setApplied(price);
    setMin(price.min?.toString() ?? "");
    setMax(price.max?.toString() ?? "");
  }

  const commit = () => {
    const read = (value: string) => (value.trim() === "" ? null : Math.max(0, Math.round(Number(value))));
    let low = read(min);
    let high = read(max);
    if (low !== null && !Number.isFinite(low)) low = null;
    if (high !== null && !Number.isFinite(high)) high = null;
    if (low !== null && high !== null && low > high) [low, high] = [high, low];
    // A limit equal to the bound is no limit.
    if (low !== null && low <= bounds.min) low = null;
    if (high !== null && high >= bounds.max) high = null;
    if (low !== price.min || high !== price.max) onApply({ min: low, max: high });
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    commit();
  };

  const field = "h-control w-full rounded-input border border-ink-muted bg-white px-3 text-small text-ink placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe";
  return (
    <form onSubmit={onSubmit} className="flex items-end gap-3">
      <div className="flex-1">
        <label htmlFor={`${id}-min`} className="text-small text-ink-muted">
          {fmt(t.priceMin, { currency })}
        </label>
        <input
          id={`${id}-min`}
          type="number"
          inputMode="numeric"
          min={bounds.min}
          max={bounds.max}
          value={min}
          placeholder={String(bounds.min)}
          onChange={(event) => setMin(event.target.value)}
          onBlur={commit}
          className={cx("mt-1", field)}
        />
      </div>
      <div className="flex-1">
        <label htmlFor={`${id}-max`} className="text-small text-ink-muted">
          {fmt(t.priceMax, { currency })}
        </label>
        <input
          id={`${id}-max`}
          type="number"
          inputMode="numeric"
          min={bounds.min}
          max={bounds.max}
          value={max}
          placeholder={String(bounds.max)}
          onChange={(event) => setMax(event.target.value)}
          onBlur={commit}
          className={cx("mt-1", field)}
        />
      </div>
      <Button type="submit" variant="secondary">
        {t.priceApply}
      </Button>
    </form>
  );
}

/**
 * Collection grid with two levels of filters (Swarovski style), sort and "Load more":
 * - A bar above the grid with one-click dropdowns for piece type, metal, gemstone and center
 *   shape (each shown only with 2 or more options), then a "Filters" button that opens a side
 *   panel from the left with every filter, price range included. On the right, the number of
 *   pieces and the sort. Active filters show as removable chips under the bar.
 * - On mobile the dropdowns become a horizontally scrolling row that opens bottom sheets, with
 *   the "Filters" button fixed at its start.
 * The full product list is rendered on the server; filters run in the browser and are kept in the
 * URL so a filtered view can be shared. Piece type, metal and price use the listing's Storefront
 * API filters (`filters`, see listingFilters).
 */
export function CollectionBrowser({
  products,
  defaultSort = "newest",
  filters = noListingFilters,
  editorial,
}: {
  products: ProductSummary[];
  defaultSort?: SortValue;
  filters?: ListingFilters;
  /** Editorial collection: 4 columns with large featured photos woven in; `hideToolbar` hides filters and count. */
  editorial?: { images: ShopifyImage[]; hideToolbar: boolean };
}) {
  const { dict } = useI18n();
  const t = dict.listing;
  const baseId = useId();
  const sortId = `${baseId}-sort`;
  const filtersButtonId = `${baseId}-filters`;
  const search = useSyncExternalStore(subscribe, getSearch, getServerSearch);
  const desktop = useSyncExternalStore(subscribeDesktop, () => window.matchMedia(DESKTOP).matches, () => true);
  const { selection, price, sort } = useMemo(() => parseQuery(search, defaultSort), [search, defaultSort]);
  // "Relevance" only where there is a relevance order (search), "Featured" only on gift guides.
  const sorts = sortOptions.filter(
    (o) => (o.value !== "relevance" || defaultSort === "relevance") && (o.value !== "featured" || defaultSort === "featured"),
  );
  const [visible, setVisible] = useState(PAGE);
  const [drawer, setDrawer] = useState(false);
  const [openFacet, setOpenFacet] = useState<FacetKey | null>(null);

  const facets: FacetValues = useMemo(() => facetValues(products, filters), [products, filters]);
  const bounds = useMemo(() => priceBounds(products, filters), [products, filters]);
  const currency = products[0]?.priceRange.minVariantPrice.currencyCode ?? "USD";
  const results = useMemo(() => applySort(applySelection(products, selection, price), sort), [products, selection, price, sort]);

  const quick = facetDefs.filter((def) => facets[def.key].length >= 2);
  const panelGroups = facetDefs.filter((def) => facets[def.key].length > 0);
  const hasFilters = panelGroups.length > 0 || bounds !== null;
  const hasPrice = price.min !== null || price.max !== null;
  const activeCount = facetDefs.reduce((sum, def) => sum + selection[def.key].length, 0) + (hasPrice ? 1 : 0);
  const chips = facetDefs.flatMap((def) => selection[def.key].map((value) => ({ key: def.key, value })));

  const update = (nextSelection: Selection, nextPrice: PriceSelection, nextSort: SortValue) => {
    setVisible(PAGE);
    const query = toQuery(nextSelection, nextPrice, nextSort, defaultSort, new URLSearchParams(window.location.search));
    history.replaceState(null, "", `${window.location.pathname}${query}`);
    window.dispatchEvent(new Event(URL_EVENT));
  };

  const toggle = (key: FacetKey, value: string) => {
    const current = selection[key];
    update({ ...selection, [key]: current.includes(value) ? current.filter((v) => v !== value) : [...current, value] }, price, sort);
  };
  const clearAll = () => update(emptySelection(), noPrice, sort);

  const facetButtonId = (key: FacetKey) => `${baseId}-${key}`;
  const closeFacet = (returnFocus = true) => {
    const key = openFacet;
    setOpenFacet(null);
    if (returnFocus && key) requestAnimationFrame(() => document.getElementById(facetButtonId(key))?.focus());
  };

  // Desktop popover: a click outside it (or on another dropdown) closes it.
  useEffect(() => {
    if (!openFacet || !desktop) return;
    const onPointerDown = (event: PointerEvent) => {
      const wrapper = document.getElementById(`${facetButtonId(openFacet)}-wrap`);
      if (wrapper && !wrapper.contains(event.target as Node)) setOpenFacet(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  });

  const closeDrawer = () => {
    setDrawer(false);
    requestAnimationFrame(() => document.getElementById(filtersButtonId)?.focus());
  };
  const shown = results.slice(0, visible);
  const piecesLabel = (count: number) => fmt(t.resultCount, { count, pieces: count === 1 ? dict.common.piece : dict.common.pieces });

  const priceLabel = (p: PriceSelection) => {
    const low = p.min !== null ? formatPrice(p.min, currency) : null;
    const high = p.max !== null ? formatPrice(p.max, currency) : null;
    return low && high ? fmt(t.priceRange, { min: low, max: high }) : low ? fmt(t.priceFrom, { min: low }) : fmt(t.priceUpTo, { max: high ?? "" });
  };

  const filtersButton = hasFilters ? (
    <Button
      id={filtersButtonId}
      variant="secondary"
      size="compact"
      onClick={() => {
        setOpenFacet(null);
        setDrawer(true);
      }}
      aria-haspopup="dialog"
      aria-expanded={drawer}
      className="shrink-0"
    >
      <Icon name="filter" className="size-4" />
      {activeCount ? fmt(t.filterCount, { count: activeCount }) : t.filters}
    </Button>
  ) : null;

  const openDef = facetDefs.find((def) => def.key === openFacet);

  return (
    <div>
      <div className={cx("mb-8 border-b border-line pb-4", editorial?.hideToolbar && "hidden")}>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* Quick filters: on mobile "Filters" stays at the start and the dropdowns scroll; on desktop it comes last */}
          <div role="group" aria-label={t.filterBy} className="flex min-w-0 items-center gap-2">
            {desktop ? null : filtersButton}
            {quick.length ? (
              <ul data-lenis-prevent-horizontal className="-my-1 -mr-gutter flex min-w-0 items-center gap-2 overflow-x-auto py-1 pr-gutter md:mr-0 md:flex-wrap md:overflow-visible md:pr-0">
                {quick.map((def) => {
                  const open = openFacet === def.key;
                  const count = selection[def.key].length;
                  const label = t.facets[def.key];
                  return (
                    <li
                      key={def.key}
                      id={`${facetButtonId(def.key)}-wrap`}
                      className="relative shrink-0"
                      onKeyDown={(event) => {
                        if (event.key === "Escape" && open && desktop) {
                          event.stopPropagation();
                          closeFacet();
                        }
                      }}
                    >
                      <button
                        id={facetButtonId(def.key)}
                        type="button"
                        aria-expanded={open}
                        aria-controls={open && desktop ? `${facetButtonId(def.key)}-popover` : undefined}
                        aria-haspopup={desktop ? undefined : "dialog"}
                        onClick={() => (open ? closeFacet(false) : setOpenFacet(def.key))}
                        className={cx(
                          "inline-flex h-control-sm items-center gap-2 border bg-white px-3 text-small whitespace-nowrap text-ink transition-colors hover:border-ink",
                          count || open ? "border-ink" : "border-line",
                          focusRing,
                        )}
                      >
                        <Icon name={def.icon} className="size-4" />
                        {count ? fmt(t.facetCount, { facet: label, count }) : label}
                        <Icon name="chevron-down" className={cx("size-3.5 transition-transform", open && "rotate-180")} />
                      </button>
                      {open && desktop ? (
                        <div
                          id={`${facetButtonId(def.key)}-popover`}
                          role="group"
                          aria-label={label}
                          data-lenis-prevent
                          className="absolute top-full left-0 z-20 mt-2 max-h-96 w-72 overflow-y-auto border border-line bg-white p-5"
                        >
                          <FacetOptions values={facets[def.key]} selected={selection[def.key]} onToggle={(value) => toggle(def.key, value)} />
                        </div>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            ) : null}
            {desktop ? filtersButton : null}
          </div>

          <div className="flex items-center justify-between gap-4 md:justify-end">
            <p className="text-small text-ink-muted" aria-live="polite">
              {piecesLabel(results.length)}
            </p>
            <label htmlFor={sortId} className="sr-only">
              {t.sortBy}
            </label>
            <select
              id={sortId}
              value={sort}
              onChange={(event) => update(selection, price, event.target.value as SortValue)}
              className={cx("h-control-sm rounded-input border border-ink-muted bg-white pr-8 pl-3 text-small text-ink", focusRing)}
            >
              {sorts.map((option) => (
                <option key={option.value} value={option.value}>
                  {t.sort[option.value]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {chips.length || hasPrice ? (
          <ul aria-label={t.activeFilters} className="mt-4 flex flex-wrap items-center gap-2">
            {chips.map(({ key, value }) => (
              <li key={`${key}:${value}`}>
                <button
                  type="button"
                  onClick={() => toggle(key, value)}
                  aria-label={fmt(t.removeFilter, { value })}
                  className={cx(
                    "inline-flex h-8 items-center gap-2 border border-line bg-white px-3 text-small text-ink transition-colors hover:border-ink",
                    focusRing,
                  )}
                >
                  {value}
                  <Icon name="close" className="size-3.5" />
                </button>
              </li>
            ))}
            {hasPrice ? (
              <li>
                <button
                  type="button"
                  onClick={() => update(selection, noPrice, sort)}
                  aria-label={fmt(t.removeFilter, { value: `${t.facets.price}: ${priceLabel(price)}` })}
                  className={cx(
                    "inline-flex h-8 items-center gap-2 border border-line bg-white px-3 text-small text-ink transition-colors hover:border-ink",
                    focusRing,
                  )}
                >
                  {t.facets.price}: {priceLabel(price)}
                  <Icon name="close" className="size-3.5" />
                </button>
              </li>
            ) : null}
            <li>
              <Button variant="link" onClick={clearAll} className="ml-2">
                {t.clearAll}
              </Button>
            </li>
          </ul>
        ) : null}
      </div>

      {results.length === 0 ? (
        <div className="py-16 text-center">
          <p>{t.noMatches}</p>
          <Button variant="link" onClick={clearAll} className="mt-4">
            {t.clearFilters}
          </Button>
        </div>
      ) : (
        <>
          {editorial ? (
            <ul className="grid grid-flow-row-dense grid-cols-2 gap-x-3 gap-y-12 lg:grid-cols-4">
              {editorialLayout(shown.length, editorial.images.length).map((item) => {
                if (item.type === "product") {
                  const product = shown[item.index];
                  return (
                    <li key={product.id} style={desktopOrder(item.desktopOrder)} className="lg:order-(--lo)">
                      <ProductCard
                        product={product}
                        priority={item.index < 2}
                        hideDescriptionOnMobile
                        sizes="(min-width: 1280px) 310px, (min-width: 1024px) 24vw, 50vw"
                      />
                    </li>
                  );
                }
                const image = editorial.images[item.index];
                return (
                  <li
                    key={`editorial-${item.index}`}
                    style={desktopOrder(item.desktopOrder)}
                    className={cx("relative col-span-2 aspect-4/5 overflow-hidden bg-cream lg:order-(--lo)", tileClass[item.desktop])}
                  >
                    <Image
                      src={image.url}
                      alt={image.altText ?? ""}
                      fill
                      priority={item.index === 0}
                      sizes={item.desktop === "wide" ? "(min-width: 1280px) 1240px, 100vw" : "(min-width: 1280px) 620px, (min-width: 1024px) 50vw, 100vw"}
                      className="object-cover"
                    />
                  </li>
                );
              })}
            </ul>
          ) : (
            <ul className="grid grid-cols-2 gap-x-3 gap-y-12 lg:grid-cols-3">
              {shown.map((product, index) => (
                <li key={product.id}>
                  <ProductCard
                    product={product}
                    priority={index < 2}
                    hideDescriptionOnMobile
                    sizes="(min-width: 1280px) 400px, (min-width: 1024px) 32vw, 50vw"
                  />
                </li>
              ))}
            </ul>
          )}
          {visible < results.length ? (
            <div className="mt-12 flex flex-col items-center gap-3">
              <p className="text-small text-ink-muted">{fmt(t.showing, { shown: shown.length, total: results.length })}</p>
              <Button variant="secondary" onClick={() => setVisible((v) => v + PAGE)}>
                {t.loadMore}
              </Button>
            </div>
          ) : null}
        </>
      )}

      {/* Mobile: a quick dropdown opens as a bottom sheet */}
      {!desktop && openDef ? (
        <Dialog open onClose={() => closeFacet()} label={t.facets[openDef.key]} size="sheet">
          <div className="px-6 pt-6 pb-8">
            <Heading level={2} size="h4">
              {t.facets[openDef.key]}
            </Heading>
            <div className="mt-6">
              <FacetOptions
                values={facets[openDef.key]}
                selected={selection[openDef.key]}
                onToggle={(value) => toggle(openDef.key, value)}
              />
            </div>
            <Button onClick={() => closeFacet()} className="mt-8 w-full">
              {fmt(t.showResults, { count: results.length, pieces: results.length === 1 ? dict.common.piece : dict.common.pieces })}
            </Button>
          </div>
        </Dialog>
      ) : null}

      {hasFilters ? (
        <Dialog open={drawer} onClose={closeDrawer} label={t.filters} size="left">
          <div className="flex min-h-dvh flex-col px-6 pt-6 pb-8">
            <Heading level={2} size="h3">
              {t.filters}
            </Heading>
            <div className="mt-8 flex-1 space-y-8">
              {panelGroups.map((def) => (
                <fieldset key={def.key}>
                  <legend className={cx("flex items-center gap-2", legendClass)}>
                    <Icon name={def.icon} className="size-4" />
                    {t.facets[def.key]}
                  </legend>
                  <div className="mt-4">
                    <FacetOptions values={facets[def.key]} selected={selection[def.key]} onToggle={(value) => toggle(def.key, value)} />
                  </div>
                </fieldset>
              ))}
              {bounds ? (
                <fieldset>
                  <legend className={legendClass}>{t.facets.price}</legend>
                  <div className="mt-4">
                    <PriceFields
                      bounds={bounds}
                      price={price}
                      currency={currency}
                      onApply={(next) => update(selection, next, sort)}
                    />
                  </div>
                </fieldset>
              ) : null}
              {activeCount ? (
                <Button variant="link" onClick={clearAll}>
                  {t.clearAll}
                </Button>
              ) : null}
            </div>
            <Button onClick={closeDrawer} className="mt-8 w-full">
              {fmt(t.showResults, { count: results.length, pieces: results.length === 1 ? dict.common.piece : dict.common.pieces })}
            </Button>
          </div>
        </Dialog>
      ) : null}
    </div>
  );
}
