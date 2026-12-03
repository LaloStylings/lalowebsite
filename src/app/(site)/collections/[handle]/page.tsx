import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { Suspense } from "react";
import { CollectionView } from "@/components/shop/CollectionView";
import { ListingFallback } from "@/components/shop/ProductListing";
import { withFallback } from "@/lib/collections";
import { getCollection, getCollections } from "@/lib/shopify";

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
  const collection = handle === PLACEHOLDER ? null : await withFallback(() => getCollection(handle, { first: 1 }), null, "collection metadata");
  if (!collection) return {};
  return {
    title: collection.seo.title ?? collection.title,
    description: collection.seo.description ?? (collection.description || undefined),
  };
}

async function Content({ params, searchParams }: PageProps<"/collections/[handle]">) {
  const { handle } = await params;
  return <CollectionView handle={handle} basePath={`/collections/${handle}`} searchParams={searchParams} />;
}

export default function CollectionPage(props: PageProps<"/collections/[handle]">) {
  return (
    <main id="main">
      <Suspense fallback={<ListingFallback />}>
        <Content {...props} />
      </Suspense>
    </main>
  );
}
