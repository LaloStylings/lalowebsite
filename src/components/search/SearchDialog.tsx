"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { ProductCard } from "@/components/shop/ProductCard";
import { Dialog, Icon } from "@/components/ui";
import { Link, useI18n } from "@/i18n/client";
import { collectionName } from "@/i18n/collections";
import { fmt } from "@/i18n/format";
import { cx } from "@/lib/cx";
import { priceFrom } from "@/lib/price";
import type { PredictiveResults, ProductSummary } from "@/lib/shopify/types";
import { collectionHref, consultationHref } from "@/lib/site";

const DEBOUNCE_MS = 250;

/** Sends the searched term to Google Tag Manager, to learn what people look for. */
export function trackSearch(term: string) {
  const value = term.trim();
  if (!value) return;
  const w = window as Window & { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: "search", search_term: value });
}

/** Wraps the parts of `text` that match a word of the query in <mark>. */
function Highlight({ text, query }: { text: string; query: string }) {
  const words = query
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0)
    .map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!words.length) return <>{text}</>;
  const pattern = new RegExp(`(${words.join("|")})`, "gi");
  return (
    <>
      {text.split(pattern).map((part, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="bg-transparent font-medium text-brand underline decoration-taupe decoration-1 underline-offset-4">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

type Option =
  | { kind: "query"; id: string; text: string }
  | { kind: "collection"; id: string; href: string; title: string }
  | { kind: "product"; id: string; href: string; title: string; image: { url: string; altText: string | null } | null; price: string }
  | { kind: "all"; id: string; href: string };

const chipClass =
  "inline-flex h-control-sm items-center border border-line px-4 text-small text-ink transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe";

const groupTitle = "text-eyebrow font-medium uppercase tracking-eyebrow text-ink-muted";

type SearchDialogProps = {
  open: boolean;
  onClose: () => void;
  /** Pieces shown before typing ("search-featured" collection or the newest New Arrivals). */
  featured: ProductSummary[];
};

/**
 * Smart search: full screen on mobile, a panel dropping from the top on desktop (native
 * <dialog>: focus trap and Escape). Popular searches and featured pieces before typing, then
 * live Shopify predictive search (products, collections, suggestions) with the matching text
 * highlighted. Arrow keys move through the results, Enter opens one; Enter in the field or
 * "View all results" opens /search with the full grid.
 */
export function SearchDialog({ open, onClose, featured }: SearchDialogProps) {
  const { dict, locale, localize } = useI18n();
  const t = dict.search;
  const router = useRouter();
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<{ term: string; data: PredictiveResults; error?: boolean } | null>(null);
  const [active, setActive] = useState(-1);

  const term = query.trim();
  const loading = term !== "" && results?.term !== term;

  // Focus the field when the panel opens.
  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [open]);

  // Debounced live search.
  useEffect(() => {
    if (!term) return;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(term)}&lang=${locale}`, { signal: controller.signal });
        const data = (await response.json()) as PredictiveResults & { error?: boolean };
        setResults({ term, data, error: !response.ok || data.error });
        setActive(-1);
      } catch (error) {
        if ((error as Error).name !== "AbortError") setResults({ term, data: { products: [], collections: [], queries: [] }, error: true });
      }
    }, DEBOUNCE_MS);
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [term, locale]);

  const searchHref = (value: string) => `/search?q=${encodeURIComponent(value)}`;
  const data = results && results.term === term ? results.data : null;

  const options: Option[] = data
    ? [
        ...data.queries
          .filter((q) => q.text.toLowerCase() !== term.toLowerCase())
          .slice(0, 4)
          .map((q, i) => ({ kind: "query" as const, id: `${listId}-q${i}`, text: q.text })),
        ...data.collections.slice(0, 4).map((c, i) => ({ kind: "collection" as const, id: `${listId}-c${i}`, href: collectionHref(c.handle), title: collectionName(c.handle, c.title, dict.nav) })),
        ...data.products.map((p, i) => ({
          kind: "product" as const,
          id: `${listId}-p${i}`,
          href: `/products/${p.handle}`,
          title: p.title,
          image: p.featuredImage,
          price: priceFrom(p, dict.common.priceFrom),
        })),
        ...(data.products.length || data.collections.length ? [{ kind: "all" as const, id: `${listId}-all`, href: searchHref(term) }] : []),
      ]
    : [];
  const noResults = Boolean(data) && data!.products.length === 0 && data!.collections.length === 0;

  const close = () => {
    onClose();
    setActive(-1);
  };

  const go = (href: string) => {
    // The /search page records its own "search" event; a direct jump to a result is recorded here.
    if (!href.startsWith("/search")) trackSearch(term);
    close();
    router.push(localize(href));
  };

  const fill = (value: string) => {
    setQuery(value);
    setActive(-1);
    inputRef.current?.focus();
  };

  const activate = (option: Option) => {
    if (option.kind === "query") fill(option.text);
    else go(option.href);
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const option = options[active];
    if (option) activate(option);
    else if (term) go(searchHref(term));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    // A search field would only clear itself on Escape: close the panel instead.
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }
    if (!options.length || (event.key !== "ArrowDown" && event.key !== "ArrowUp")) return;
    event.preventDefault();
    setActive((index) =>
      event.key === "ArrowDown" ? (index + 1) % options.length : index <= 0 ? options.length - 1 : index - 1,
    );
  };

  // Keep the active option visible.
  const activeId = active >= 0 ? options[active]?.id : undefined;
  useEffect(() => {
    if (activeId) document.getElementById(activeId)?.scrollIntoView({ block: "nearest" });
  }, [activeId]);

  const optionProps = (option: Option, index: number) => ({
    id: option.id,
    role: "option" as const,
    "aria-selected": index === active,
    onMouseEnter: () => setActive(index),
  });
  const indexOf = (option: Option) => options.indexOf(option);

  const popular = (
    <div>
      <p className={groupTitle}>{t.popular}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {t.popularTerms.map((value) => (
          <li key={value}>
            <button type="button" onClick={() => fill(value)} className={chipClass}>
              {value}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );

  let body: ReactNode;
  if (!term) {
    body = (
      <div className="space-y-10">
        {popular}
        {featured.length ? (
          <div>
            <p className={groupTitle}>{t.featured}</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3 lg:grid-cols-6">
              {featured.slice(0, 6).map((product) => (
                <li
                  key={product.id}
                  onClickCapture={(event) => {
                    // Following a piece closes the panel; the wishlist heart does not.
                    if ((event.target as Element).closest("a")) close();
                  }}
                >
                  <ProductCard product={product} layout="compact" sizes="(min-width: 1024px) 16vw, (min-width: 768px) 33vw, 50vw" />
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    );
  } else if (!data) {
    body = (
      <p role="status" className="text-ink-muted">
        {t.loading}
      </p>
    );
  } else if (results?.error) {
    body = (
      <p role="alert" className="text-ink-muted">
        {t.error}
      </p>
    );
  } else if (noResults) {
    body = (
      <div className="space-y-10">
        <div role="status">
          <p className="font-display text-h3 uppercase tracking-heading text-brand">{fmt(t.noResults, { query: term })}</p>
          <p className="mt-3 text-ink-muted">{t.noResultsHint}</p>
        </div>
        {popular}
        <p>
          <Link
            href={consultationHref}
            onClick={close}
            className="text-small font-medium underline decoration-1 underline-offset-4 transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe"
          >
            {t.designIt}
          </Link>
        </p>
      </div>
    );
  } else {
    const queries = options.filter((o) => o.kind === "query");
    const collections = options.filter((o) => o.kind === "collection");
    const products = options.filter((o) => o.kind === "product");
    const all = options.find((o) => o.kind === "all");
    const rowClass = (option: Option) =>
      cx("flex w-full cursor-pointer items-center gap-4 px-3 py-2 text-left transition-colors", indexOf(option) === active && "bg-cream");
    body = (
      <div id={listId} role="listbox" aria-label={t.dialogLabel} className="grid gap-10 md:grid-cols-12">
        <div className={cx("space-y-8 md:col-span-4", !queries.length && !collections.length && "hidden")}>
          {queries.length ? (
            <div role="group" aria-labelledby={`${listId}-gq`}>
              <p id={`${listId}-gq`} className={groupTitle}>
                {t.suggestions}
              </p>
              <ul className="mt-3 -mx-3" role="presentation">
                {queries.map((option) => (
                  <li key={option.id} {...optionProps(option, indexOf(option))} onClick={() => activate(option)} className={rowClass(option)}>
                    <Icon name="search" className="size-4 text-ink-muted" />
                    <span>
                      <Highlight text={option.kind === "query" ? option.text : ""} query={term} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {collections.length ? (
            <div role="group" aria-labelledby={`${listId}-gc`}>
              <p id={`${listId}-gc`} className={groupTitle}>
                {t.collections}
              </p>
              <ul className="mt-3 -mx-3" role="presentation">
                {collections.map((option) =>
                  option.kind === "collection" ? (
                    <li key={option.id} {...optionProps(option, indexOf(option))} onClick={() => activate(option)} className={rowClass(option)}>
                      <span className="font-display text-h4 uppercase tracking-heading text-brand">
                        <Highlight text={option.title} query={term} />
                      </span>
                    </li>
                  ) : null,
                )}
              </ul>
            </div>
          ) : null}
        </div>
        <div className={queries.length || collections.length ? "md:col-span-8" : "md:col-span-12"}>
          {products.length ? (
            <div role="group" aria-labelledby={`${listId}-gp`}>
              <p id={`${listId}-gp`} className={groupTitle}>
                {t.products}
              </p>
              <ul
                className={cx("mt-3 -mx-3 grid gap-1 sm:grid-cols-2", !queries.length && !collections.length && "lg:grid-cols-3")}
                role="presentation"
              >
                {products.map((option) =>
                  option.kind === "product" ? (
                    <li key={option.id} {...optionProps(option, indexOf(option))} onClick={() => activate(option)} className={rowClass(option)}>
                      <span className="relative aspect-square w-16 shrink-0 overflow-hidden border border-line bg-white">
                        {option.image ? (
                          <Image src={option.image.url} alt="" fill sizes="64px" className="object-cover" />
                        ) : null}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate font-display text-h4 uppercase tracking-heading text-brand">
                          <Highlight text={option.title} query={term} />
                        </span>
                        <span className="block text-small text-ink">{option.price}</span>
                      </span>
                    </li>
                  ) : null,
                )}
              </ul>
            </div>
          ) : null}
          {all ? (
            <p className="mt-6">
              <span
                {...optionProps(all, indexOf(all))}
                onClick={() => activate(all)}
                className={cx(
                  "inline-flex cursor-pointer items-center gap-2 px-3 py-2 text-button font-medium uppercase tracking-button text-brand underline decoration-1 underline-offset-6",
                  indexOf(all) === active && "bg-cream",
                )}
              >
                {t.viewAll}
                <Icon name="chevron-right" className="size-4" />
              </span>
            </p>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <Dialog open={open} onClose={close} label={t.dialogLabel} size="top">
      <div className="mx-auto max-w-content px-gutter pt-6 pb-12">
        <form role="search" onSubmit={onSubmit} className="mr-14 flex items-center gap-3 border-b border-ink pb-3 focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-taupe">
          <Icon name="search" className="size-5 shrink-0 text-ink-muted" />
          <label htmlFor={`${listId}-input`} className="sr-only">
            {t.inputLabel}
          </label>
          <input
            ref={inputRef}
            id={`${listId}-input`}
            type="search"
            role="combobox"
            aria-expanded={options.length > 0}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={activeId}
            autoComplete="off"
            enterKeyHint="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(-1);
            }}
            onKeyDown={onKeyDown}
            placeholder={t.placeholder}
            className="h-control min-w-0 flex-1 bg-transparent text-body text-ink md:text-h4 placeholder:text-ink-muted focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {query ? (
            <button
              type="button"
              onClick={() => fill("")}
              className="inline-flex size-control-sm items-center justify-center text-ink-muted transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-taupe"
            >
              <Icon name="close" label={t.clear} className="size-4" />
            </button>
          ) : null}
        </form>
        <div className="mt-8" aria-busy={loading}>
          {body}
        </div>
      </div>
    </Dialog>
  );
}
