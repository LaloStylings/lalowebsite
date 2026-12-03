import type { Metadata } from "next";
import { Suspense } from "react";
import { CollectionView } from "@/components/shop/CollectionView";
import { ListingFallback } from "@/components/shop/ProductListing";
import { collectionHandles } from "@/lib/site";

export const metadata: Metadata = {
  title: "New Arrivals",
};

/** The /new-arrivals page of the current site: the archive template for the New Arrivals collection. */
export default function NewArrivalsPage({ searchParams }: PageProps<"/new-arrivals">) {
  return (
    <main id="main">
      <Suspense fallback={<ListingFallback />}>
        <CollectionView
          handle={collectionHandles.newArrivals}
          basePath="/new-arrivals"
          searchParams={searchParams}
          title="New Arrivals"
          crumbs={[{ label: "Home", href: "/" }]}
        />
      </Suspense>
    </main>
  );
}
