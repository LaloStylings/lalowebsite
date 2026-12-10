import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { CollectionBrowser } from "@/components/shop/CollectionBrowser";
import { CollectionHeader } from "@/components/shop/CollectionHeader";
import { Container } from "@/components/ui";
import { localizePath } from "@/i18n/config";
import { collectionName } from "@/i18n/collections";
import { dictionaryFor, getLocale } from "@/i18n/dictionaries";
import { fmt } from "@/i18n/format";
import { alternates } from "@/i18n/metadata";
import { withFallback } from "@/lib/collections";
import { listingFilters } from "@/lib/facets";
import { getCollection, getCollectionProducts, getCollections } from "@/lib/shopify";

/** Placeholder so the route builds without Shopify credentials (Cache Components needs at least one param). */
const PLACEHOLDER = "__placeholder__";

export async function generateStaticParams() {
  const collections = await withFallback(getCollections, [], "collections static params");
  const handles = collections.map((c) => c.handle);
  return (handles.length ? handles : [PLACEHOLDER]).map((handle) => ({ handle }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[country]/collections/[handle]">): Promise<Metadata> {
  "use cache";
  cacheLife("hours");
  const { handle } = await params;
  if (handle === PLACEHOLDER) return {};
  const locale = await getLocale();
  const { meta, common, nav } = dictionaryFor(locale);
  const data = await withFallback(() => getCollectionProducts(handle, "CREATED", true), null, "collection metadata");
  if (!data) return {};
  const { collection, products } = data;
  const name = collectionName(handle, collection.title, nav);
  // A Shopify SEO title is kept only for collections whose name is not translated by the site.
  const title = (name === collection.title ? collection.seo.title : null) ?? fmt(meta.collection.title, { title: name });
  const description =
    collection.seo.description ??
    (collection.description ||
      fmt(meta.collection.description, {
        title: name,
        count: products.length,
        pieces: products.length === 1 ? common.piece : common.pieces,
      }));
  const image = collection.image ?? products[0]?.featuredImage;
  return {
    title,
    description,
    alternates: alternates(locale, `/collections/${handle}`),
    openGraph: { title, description, images: image ? [{ url: image.url }] : undefined },
  };
}

async function CollectionContent({ params }: Pick<PageProps<"/[lang]/[country]/collections/[handle]">, "params">) {
  const { handle } = await params;
  if (handle === PLACEHOLDER) notFound();
  const [data, filters] = await Promise.all([
    getCollectionProducts(handle, "CREATED", true),
    withFallback(async () => (await getCollection(handle, { first: 1 }))?.filters ?? [], [], "collection filters"),
  ]);
  if (!data || data.products.length === 0) redirect(localizePath(await getLocale(), "/collections"));
  const { collection, products } = data;
  const { common, nav } = dictionaryFor(await getLocale());
  const name = collectionName(handle, collection.title, nav);

  return (
    <>
      <CollectionHeader
        title={name}
        description={collection.description}
        count={products.length}
        crumbs={[{ label: common.home, href: "/" }, { label: common.shop, href: "/collections" }, { label: name }]}
      />
      <Container className="pb-section">
        <CollectionBrowser products={products} filters={listingFilters(filters)} />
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

export default function CollectionPage({ params }: PageProps<"/[lang]/[country]/collections/[handle]">) {
  return (
    <main id="main">
      <Suspense fallback={<ListingFallback />}>
        <CollectionContent params={params} />
      </Suspense>
    </main>
  );
}
