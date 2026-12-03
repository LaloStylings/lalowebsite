import Link from "next/link";
import { Button, Container, Heading } from "@/components/ui";
import { listingHref, type ListingParams } from "@/lib/listing";
import type { PageInfo, ProductFilterGroup, ProductSummary } from "@/lib/shopify";
import { FilterForm, SortSelect } from "./ListingControls";
import { ProductCard } from "./ProductCard";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-2 text-small text-ink-muted">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {i > 0 ? <span aria-hidden="true">/</span> : null}
            {item.href ? (
              <Link href={item.href} className="transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-taupe">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Archive header (S1 of the shop template): title and breadcrumbs. */
export function ListingHeader({ title, crumbs }: { title: string; crumbs: Crumb[] }) {
  return (
    <section className="pt-section pb-10">
      <Container>
        <Heading level={1}>{title}</Heading>
        <Breadcrumbs items={crumbs} className="mt-4" />
      </Container>
    </section>
  );
}

type ProductListingProps = {
  basePath: string;
  params: ListingParams;
  products: ProductSummary[];
  pageInfo: PageInfo;
  filters?: ProductFilterGroup[];
};

/** Archive body (S2): filter sidebar, sort bar, product grid and pagination. */
export function ProductListing({ basePath, params, products, pageInfo, filters = [] }: ProductListingProps) {
  const hasSidebar = filters.some((group) => group.type === "LIST" && group.values.length > 0);
  return (
    <section aria-label="Products" className="pb-section">
      <Container className={hasSidebar ? "grid gap-10 lg:grid-cols-4" : undefined}>
        {hasSidebar ? (
          <aside className="bg-cream p-6 lg:self-start">
            <FilterForm basePath={basePath} sort={params.sort} groups={filters} active={params.filters} />
          </aside>
        ) : null}
        <div className={hasSidebar ? "lg:col-span-3" : undefined}>
          <div className="mb-6 flex justify-end">
            <SortSelect basePath={basePath} sort={params.sort} filters={params.filters} />
          </div>
          {products.length === 0 ? (
            <p>Sorry, nothing to see here...</p>
          ) : (
            <ul className={hasSidebar ? "grid gap-6 sm:grid-cols-2 xl:grid-cols-3" : "grid gap-6 sm:grid-cols-2 lg:grid-cols-4"}>
              {products.map((product) => (
                <li key={product.id}>
                  <ProductCard product={product} />
                </li>
              ))}
            </ul>
          )}
          {pageInfo.hasPreviousPage || pageInfo.hasNextPage ? (
            <nav aria-label="Pagination" className="mt-12 flex justify-center gap-4">
              {pageInfo.hasPreviousPage ? (
                <Button href={listingHref(basePath, params, { before: pageInfo.startCursor })} variant="secondary">
                  Previous
                </Button>
              ) : null}
              {pageInfo.hasNextPage ? (
                <Button href={listingHref(basePath, params, { after: pageInfo.endCursor })} variant="secondary">
                  Next
                </Button>
              ) : null}
            </nav>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

/** Placeholder shown while a listing streams in. */
export function ListingFallback() {
  return (
    <div className="pb-section">
      <Container>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <li key={i} className="aspect-3/4 bg-cream" />
          ))}
        </ul>
        <p className="sr-only">Loading products</p>
      </Container>
    </div>
  );
}
