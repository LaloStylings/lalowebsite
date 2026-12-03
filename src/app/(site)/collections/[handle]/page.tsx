import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CollectionBrowser } from "@/components/shop/CollectionBrowser";
import { CollectionHeader } from "@/components/shop/CollectionHeader";
import { Container } from "@/components/ui";
import { withFallback } from "@/lib/collections";
import { getCollectionProducts, getCollections } from "@/lib/shopify";

/** Placeholder so the route builds without Shopify credentials (Cache Components needs at least one param). */
const PLACEHOLDER = "__placeholder__";

export async function generateStaticParams() {
  const collections = await withFallback(getCollections, [], "collections static params");
  const handles = collections.map((c) => c.handle);
  return (handles.length ? handles : [PLACEHOLDER]).map((handle) => ({ handle }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[handle]">): Promise<Metadata> {
  "use cache";
  cacheLife("hours");
  const { handle } = await params;
  if (handle === PLACEHOLDER) return {};
  const data = await withFallback(() => getCollectionProducts(handle, "CREATED", true), null, "collection metadata");
  if (!data) return {};
  const { collection, products } = data;
  const title = collection.seo.title ?? `${collection.title} | Fine Jewelry`;
  const description =
    collection.seo.description ??
    (collection.description ||
      `Shop ${collection.title} by Lalo Stylings: ${products.length} fine jewelry ${products.length === 1 ? "piece" : "pieces"} handcrafted in Los Angeles.`);
  const image = collection.image ?? products[0]?.featuredImage;
  return {
    title,
    description,
    alternates: { canonical: `/collections/${handle}` },
    openGraph: { title, description, images: image ? [{ url: image.url }] : undefined },
  };
}

async function CollectionContent({ params }: Pick<PageProps<"/collections/[handle]">, "params">) {
  const { handle } = await params;
  if (handle === PLACEHOLDER) notFound();
  const data = await getCollectionProducts(handle, "CREATED", true);
  if (!data || data.products.length === 0) notFound();
  const { collection, products } = data;

  return (
    <>
      <CollectionHeader
        title={collection.title}
        description={collection.description}
        count={products.length}
        crumbs={[{ label: "Home", href: "/" }, { label: "Shop", href: "/collections" }, { label: collection.title }]}
      />
      <Container className="pb-section">
        <CollectionBrowser products={products} />
      </Container>
    </>
  );
}

function ListingFallback() {
  return (
    <Container className="py-16" aria-hidden="true">
      <div className="h-12 w-1/3 bg-cream" />
      <ul className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <li key={i} className="aspect-square bg-cream" />
        ))}
      </ul>
    </Container>
  );
}

export default function CollectionPage({ params }: PageProps<"/collections/[handle]">) {
  return (
    <main id="main">
      <Suspense fallback={<ListingFallback />}>
        <CollectionContent params={params} />
      </Suspense>
    </main>
  );
}
