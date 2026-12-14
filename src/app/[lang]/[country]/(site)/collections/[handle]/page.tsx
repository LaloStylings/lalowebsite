import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { CollectionBrowser } from "@/components/shop/CollectionBrowser";
import { CollectionHeader } from "@/components/shop/CollectionHeader";
import { EditorialFeature } from "@/components/shop/EditorialFeature";
import { EditorialHeader } from "@/components/shop/EditorialHeader";
import { Container, Heading } from "@/components/ui";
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

/** Editorial collections with fewer products than this hide the filter bar and the piece count. */
const EDITORIAL_TOOLBAR_MIN = 8;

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
  // Editorial layout: the hero photo is the Open Graph image.
  const image = collection.editorial?.hero ?? collection.image ?? products[0]?.featuredImage;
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
  const [newest, filters] = await Promise.all([
    getCollectionProducts(handle, "CREATED", true),
    withFallback(async () => (await getCollection(handle, { first: 1 }))?.filters ?? [], [], "collection filters"),
  ]);
  // Editorial layout (custom.editorial_hero set): the collection's own order in Shopify.
  const editorial = newest?.collection.editorial ?? null;
  const data = editorial ? ((await getCollectionProducts(handle, "COLLECTION_DEFAULT")) ?? newest) : newest;
  if (!data || data.products.length === 0) redirect(localizePath(await getLocale(), "/collections"));
  const { collection, products } = data;
  const { common, nav, listing } = dictionaryFor(await getLocale());
  const name = collectionName(handle, collection.title, nav);
  const crumbs = [{ label: common.home, href: "/" }, { label: common.shop, href: "/collections" }, { label: name }];

  if (editorial) {
    // Featured product: custom.editorial_featured if it is in the collection, else the first in the manual order.
    const featured = products.find((p) => p.handle === editorial.featuredHandle) ?? products[0];
    const family = products.filter((p) => p.id !== featured.id);
    // Left photo: the first editorial image, else the featured product's "on hand" photo.
    const photo = editorial.images[0] ?? (featured.hoverIsLifestyle ? featured.hoverImage : null);
    return (
      <>
        <EditorialHeader title={name} description={collection.description} hero={editorial.hero} crumbs={crumbs} />
        <Container className="pb-section">
          <EditorialFeature product={featured} image={photo} />
        </Container>
        {family.length ? (
          <Container className="pb-section">
            <Heading level={2} size="h4" className="mb-8">
              {fmt(listing.familyTitle, { name })}
            </Heading>
            <CollectionBrowser
              products={family}
              filters={listingFilters(filters)}
              defaultSort="featured"
              editorial={{ hideToolbar: family.length < EDITORIAL_TOOLBAR_MIN }}
            />
          </Container>
        ) : null}
      </>
    );
  }

  return (
    <>
      <CollectionHeader title={name} description={collection.description} count={products.length} crumbs={crumbs} />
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
