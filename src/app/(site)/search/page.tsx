import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductCard } from "@/components/shop/ProductCard";
import { Button, Container, Heading, Icon, Section } from "@/components/ui";
import { withFallback } from "@/lib/collections";
import { getProducts } from "@/lib/shopify";

export const metadata: Metadata = {
  title: "Search",
  robots: { index: false, follow: true },
};

async function Results({ searchParams }: PageProps<"/search">) {
  const raw = (await searchParams).q;
  const query = (Array.isArray(raw) ? raw[0] : raw)?.trim() ?? "";
  if (!query) return null;
  const products = await withFallback(() => getProducts({ query, first: 48 }), [], "search");
  return (
    <div className="mt-12">
      <p className="text-small text-ink-muted" role="status">
        {products.length} {products.length === 1 ? "result" : "results"} for “{query}”
      </p>
      {products.length ? (
        <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8">
          <p>We could not find pieces matching your search.</p>
          <Button href="/collections" variant="secondary" className="mt-6">
            Shop All Jewelry
          </Button>
        </div>
      )}
    </div>
  );
}

/** Product search (Shopify search syntax), reached from the header search icon. */
export default function SearchPage(props: PageProps<"/search">) {
  return (
    <main id="main">
      <Section>
        <Container>
          <Heading level={1} size="h2">
            Search
          </Heading>
          <form action="/search" role="search" className="mt-8 flex max-w-2xl gap-3">
            <label htmlFor="search-q" className="sr-only">
              Search pieces
            </label>
            <input
              id="search-q"
              name="q"
              type="search"
              placeholder="Search rings, gemstones, collections…"
              className="h-control flex-1 rounded-input border border-ink-muted bg-white px-4 text-body text-ink placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe"
            />
            <Button type="submit">
              <Icon name="search" className="size-4" />
              Search
            </Button>
          </form>
          <Suspense fallback={<p className="mt-12 text-ink-muted">Searching…</p>}>
            <Results {...props} />
          </Suspense>
        </Container>
      </Section>
    </main>
  );
}
