import type { Metadata } from "next";
import { Suspense } from "react";
import { PAGE_SIZE } from "@/components/shop/CollectionView";
import { ListingFallback, ListingHeader, ProductListing } from "@/components/shop/ProductListing";
import { parseListingParams, productSort } from "@/lib/listing";
import { getProductsPage } from "@/lib/shopify";

export const metadata: Metadata = {
  title: "Shop All Jewelry",
};

async function AllProducts({ searchParams }: PageProps<"/collections">) {
  const params = parseListingParams(await searchParams);
  const { products, pageInfo } = await getProductsPage({
    ...productSort(params.sort),
    first: PAGE_SIZE,
    after: params.after,
    before: params.before,
  });
  return <ProductListing basePath="/collections" params={params} products={products} pageInfo={pageInfo} />;
}

/** Equivalent of /shop on the current site: every published product. */
export default function ShopPage(props: PageProps<"/collections">) {
  return (
    <main id="main">
      <ListingHeader title="Shop All Jewelry" crumbs={[{ label: "Home", href: "/" }, { label: "Products" }]} />
      <Suspense fallback={<ListingFallback />}>
        <AllProducts {...props} />
      </Suspense>
    </main>
  );
}
