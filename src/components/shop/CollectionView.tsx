import { notFound } from "next/navigation";
import { collectionSort, parseListingParams } from "@/lib/listing";
import { getCollection } from "@/lib/shopify";
import { ListingHeader, ProductListing, type Crumb } from "./ProductListing";

type CollectionViewProps = {
  handle: string;
  basePath: string;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
  /** Overrides the collection title (e.g. the /new-arrivals page). */
  title?: string;
  /** Breadcrumbs; the current page is appended automatically. */
  crumbs?: Crumb[];
};

export const PAGE_SIZE = 20;

/**
 * Shop archive template (inventory §6.1) for one Shopify collection.
 * 404 when the collection does not exist or has no published products.
 */
export async function CollectionView({
  handle,
  basePath,
  searchParams,
  title,
  crumbs = [{ label: "Home", href: "/" }, { label: "Products", href: "/collections" }],
}: CollectionViewProps) {
  const params = parseListingParams(await searchParams);
  const collection = await getCollection(handle, {
    ...collectionSort(params.sort),
    first: PAGE_SIZE,
    after: params.after,
    before: params.before,
    filters: params.filters,
  });

  const unfiltered = params.filters.length === 0 && !params.after && !params.before;
  if (!collection || (unfiltered && collection.products.length === 0)) notFound();

  const heading = title ?? collection.title;
  return (
    <>
      <ListingHeader title={heading} crumbs={[...crumbs, { label: heading }]} />
      <ProductListing
        basePath={basePath}
        params={params}
        products={collection.products}
        pageInfo={collection.pageInfo}
        filters={collection.filters}
      />
    </>
  );
}
