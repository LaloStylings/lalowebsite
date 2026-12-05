import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchTracker } from "@/components/search/SearchTracker";
import { CollectionBrowser } from "@/components/shop/CollectionBrowser";
import { Button, Container, Heading, Icon, Section } from "@/components/ui";
import { Link } from "@/i18n/client";
import { localizePath } from "@/i18n/config";
import { dictionaryFor, getDictionary, getLocale } from "@/i18n/dictionaries";
import { fmt } from "@/i18n/format";
import { withFallback } from "@/lib/collections";
import { listingFilters } from "@/lib/facets";
import { searchFilters, searchProducts } from "@/lib/shopify";
import { consultationHref } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = dictionaryFor(await getLocale());
  return { title: meta.search.title, robots: { index: false, follow: true } };
}

const readQuery = async (searchParams: PageProps<"/[lang]/[country]/search">["searchParams"]) => {
  const raw = (await searchParams).q;
  return ((Array.isArray(raw) ? raw[0] : raw) ?? "").trim().slice(0, 100);
};

const chipClass =
  "inline-flex h-control-sm items-center border border-line px-4 text-small text-ink transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe";

async function Results({ searchParams }: Pick<PageProps<"/[lang]/[country]/search">, "searchParams">) {
  const query = await readQuery(searchParams);
  if (!query) return null;
  const { search: t } = await getDictionary();
  const [products, filters] = await Promise.all([
    withFallback(() => searchProducts(query), [], "search"),
    withFallback(() => searchFilters(query), [], "search filters"),
  ]);
  return (
    <div className="mt-12">
      <SearchTracker term={query} />
      <p className="text-small text-ink-muted" role="status">
        {fmt(products.length === 1 ? t.resultsCountOne : t.resultsCount, { count: products.length, query })}
      </p>
      {products.length ? (
        <div className="mt-8">
          <CollectionBrowser products={products} defaultSort="relevance" filters={listingFilters(filters)} />
        </div>
      ) : (
        <div className="mt-8 space-y-10">
          <div>
            <p className="font-display text-h3 uppercase tracking-heading text-brand">{fmt(t.noResults, { query })}</p>
            <p className="mt-3 text-ink-muted">{t.noResultsHint}</p>
          </div>
          <div>
            <p className="text-eyebrow font-medium uppercase tracking-eyebrow text-ink-muted">{t.popular}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {t.popularTerms.map((term) => (
                <li key={term}>
                  <Link href={`/search?q=${encodeURIComponent(term)}`} className={chipClass}>
                    {term}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Button href={consultationHref} variant="secondary">
            {t.designIt}
          </Button>
        </div>
      )}
    </div>
  );
}

async function SearchForm({ searchParams }: Pick<PageProps<"/[lang]/[country]/search">, "searchParams">) {
  const query = await readQuery(searchParams);
  const locale = await getLocale();
  const { search: t } = dictionaryFor(locale);
  return (
    <form action={localizePath(locale, "/search")} role="search" className="mt-8 flex max-w-2xl gap-3">
      <label htmlFor="search-q" className="sr-only">
        {t.inputLabel}
      </label>
      <input
        id="search-q"
        name="q"
        type="search"
        defaultValue={query}
        placeholder={t.placeholder}
        className="h-control flex-1 rounded-input border border-ink-muted bg-white px-4 text-body text-ink placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe"
      />
      <Button type="submit">
        <Icon name="search" className="size-4" />
        {t.submit}
      </Button>
    </form>
  );
}

/** Full search results (Shopify storefront search) with the same grid, filters and sort as the collections. */
export default async function SearchPage({ searchParams }: PageProps<"/[lang]/[country]/search">) {
  const { search: t } = await getDictionary();
  return (
    <main id="main">
      <Section>
        <Container>
          <Heading level={1} size="h2">
            {t.pageTitle}
          </Heading>
          <Suspense fallback={<div className="mt-8 h-control max-w-2xl bg-cream" />}>
            <SearchForm searchParams={searchParams} />
          </Suspense>
          <Suspense fallback={<p className="mt-12 text-ink-muted">{t.loading}</p>}>
            <Results searchParams={searchParams} />
          </Suspense>
        </Container>
      </Section>
    </main>
  );
}
