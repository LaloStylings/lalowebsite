import type { Metadata } from "next";
import { CollectionBrowser } from "@/components/shop/CollectionBrowser";
import { CollectionHeader } from "@/components/shop/CollectionHeader";
import { Button, Container } from "@/components/ui";
import { dictionaryFor, getDictionary, getLocale } from "@/i18n/dictionaries";
import { alternates } from "@/i18n/metadata";
import { withFallback } from "@/lib/collections";
import { getAllProducts } from "@/lib/shopify";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { meta } = dictionaryFor(locale);
  return { title: meta.collections.title, description: meta.collections.description, alternates: alternates(locale, "/collections") };
}

/** Every published product (replaces /shop of the WordPress site). */
export default async function ShopPage() {
  const { common, listing } = await getDictionary();
  const products = await withFallback(() => getAllProducts("CREATED_AT", true), [], "all products");
  return (
    <main id="main">
      <CollectionHeader title={listing.shopAllTitle} count={products.length} crumbs={[{ label: common.home, href: "/" }, { label: common.shop }]} />
      <Container className="pb-section">
        {products.length ? (
          <CollectionBrowser products={products} />
        ) : (
          <div className="py-16 text-center">
            <p>{listing.comingSoon}</p>
            <Button href="/custom-jewelry" variant="secondary" className="mt-6">
              {common.designYourOwn}
            </Button>
          </div>
        )}
      </Container>
    </main>
  );
}
