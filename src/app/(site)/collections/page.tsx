import type { Metadata } from "next";
import { CollectionBrowser } from "@/components/shop/CollectionBrowser";
import { CollectionHeader } from "@/components/shop/CollectionHeader";
import { Button, Container } from "@/components/ui";
import { withFallback } from "@/lib/collections";
import { getAllProducts } from "@/lib/shopify";

export const metadata: Metadata = {
  title: "Shop All Fine Jewelry",
  description: "Shop every Lalo Stylings piece: rings with diamonds and colored gemstones, handcrafted one by one in Los Angeles.",
  alternates: { canonical: "/collections" },
};

/** Every published product (replaces /shop of the WordPress site). */
export default async function ShopPage() {
  const products = await withFallback(() => getAllProducts("CREATED_AT", true), [], "all products");
  return (
    <main id="main">
      <CollectionHeader title="Shop All Jewelry" count={products.length} crumbs={[{ label: "Home", href: "/" }, { label: "Shop" }]} />
      <Container className="pb-section">
        {products.length ? (
          <CollectionBrowser products={products} />
        ) : (
          <div className="py-16 text-center">
            <p>Our pieces will be available here shortly.</p>
            <Button href="/custom-jewelry" variant="secondary" className="mt-6">
              Design Your Own
            </Button>
          </div>
        )}
      </Container>
    </main>
  );
}
