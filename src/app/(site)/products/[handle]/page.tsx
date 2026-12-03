import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { TitleWithRules } from "@/components/sections/shared/TitleWithRules";
import { Breadcrumbs } from "@/components/shop/Breadcrumbs";
import { priceFrom } from "@/components/shop/ProductCard";
import { ProductCarousel } from "@/components/shop/ProductCarousel";
import { ProductGallery } from "@/components/shop/ProductGallery";
import { ProductPurchase } from "@/components/shop/ProductPurchase";
import { RingSizeDialog } from "@/components/shop/RingSizeDialog";
import { Container, Heading, Icon, type IconName } from "@/components/ui";
import { productAlt } from "@/lib/alt";
import { withFallback } from "@/lib/collections";
import { metafieldParagraphs } from "@/lib/metafield";
import { getAllProducts, getInstallments, getProduct, getRelatedProducts, type Product } from "@/lib/shopify";
import { siteUrl } from "@/lib/site";

/** Placeholder so the route builds without Shopify credentials (Cache Components needs at least one param). */
const PLACEHOLDER = "__placeholder__";

export async function generateStaticParams() {
  const products = await withFallback(() => getAllProducts(), [], "product static params");
  const handles = products.map((p) => p.handle);
  return (handles.length ? handles : [PLACEHOLDER]).map((handle) => ({ handle }));
}

/** Material from the variant options, e.g. "Yellow Gold 14k" (only when there is a single one). */
function material(product: Product): string | null {
  const option = product.options.find((o) => o.name.toLowerCase() === "material");
  return option && option.values.length === 1 ? option.values[0] : null;
}

/** "Lux | Ring in Yellow Gold 14k", unless the product has its own SEO title in Shopify. */
function seoTitle(product: Product): string {
  if (product.seo.title) return product.seo.title;
  const kind = product.productType || "Fine Jewelry";
  const metal = material(product);
  return `${product.title} | ${kind}${metal ? ` in ${metal}` : ""}`;
}

/** Plain text of the description (for meta description and structured data). */
function plainDescription(product: Product): string {
  return product.descriptionHtml.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function seoDescription(product: Product): string {
  if (product.seo.description) return product.seo.description;
  const details = [plainDescription(product), ...metafieldParagraphs(product.stoneDetails)].filter(Boolean).join(" ");
  const base = details || `${product.title}, ${product.productType ? product.productType.toLowerCase() : "fine jewelry"} handcrafted in Los Angeles by Lalo Stylings.`;
  return base.length > 158 ? `${base.slice(0, 155).replace(/\s+\S*$/, "")}…` : base;
}

export async function generateMetadata({ params }: PageProps<"/products/[handle]">): Promise<Metadata> {
  "use cache";
  cacheLife("hours");
  const { handle } = await params;
  if (handle === PLACEHOLDER) return {};
  const product = await withFallback(() => getProduct(handle), null, "product metadata");
  if (!product) return {};
  const title = seoTitle(product);
  const description = seoDescription(product);
  const image = product.featuredImage;
  return {
    title,
    description,
    alternates: { canonical: `/products/${handle}` },
    openGraph: {
      title,
      description,
      images: image ? [{ url: image.url, width: image.width ?? undefined, height: image.height ?? undefined, alt: productAlt(image, product) }] : undefined,
    },
  };
}

const trust: { icon: IconName; text: string }[] = [
  { icon: "usa", text: "Proudly Made in the USA" },
  { icon: "certificate", text: "Certificate of Authenticity" },
  { icon: "handcrafted", text: "Handcrafted by artisans in Los Angeles" },
];

function productJsonLd(product: Product, description: string) {
  const offers = product.variants.map((variant) => ({
    "@type": "Offer",
    sku: variant.sku || undefined,
    price: Number(variant.price.amount).toFixed(2),
    priceCurrency: variant.price.currencyCode,
    availability: variant.availableForSale ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    url: `${siteUrl}/products/${product.handle}`,
  }));
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description,
    image: product.images.map((image) => image.url),
    sku: product.variants.find((v) => v.sku)?.sku || undefined,
    brand: { "@type": "Brand", name: "Lalo Stylings" },
    category: product.productType || undefined,
    offers: offers.length === 1 ? offers[0] : offers,
  };
}

async function ProductDetails({ params }: Pick<PageProps<"/products/[handle]">, "params">) {
  const { handle } = await params;
  if (handle === PLACEHOLDER) notFound();
  const product = await getProduct(handle);
  if (!product) notFound();
  const installments = await getInstallments(handle);

  const stoneDetails = metafieldParagraphs(product.stoneDetails);
  const images = (product.images.length ? product.images : product.featuredImage ? [product.featuredImage] : []).map((image, i) => ({
    ...image,
    alt: productAlt(image, product, i > 0 ? `view ${i + 1}` : undefined),
  }));
  const description = plainDescription(product);
  const collection = product.collection;

  return (
    <section aria-labelledby="product-title" className="pb-section">
      <JsonLd data={productJsonLd(product, description || stoneDetails.join(" ") || product.title)} />
      <Container>
        <Breadcrumbs
          className="py-6"
          items={[
            { label: "Home", href: "/" },
            collection ? { label: collection.title, href: `/collections/${collection.handle}` } : { label: "Shop", href: "/collections" },
            { label: product.title },
          ]}
        />
      </Container>
      <div className="mx-auto grid max-w-content gap-10 lg:grid-cols-2 lg:gap-16 lg:px-gutter">
        <ProductGallery images={images} />

        <div className="px-gutter lg:px-0">
          <Heading level={1} size="h1" id="product-title">
            {product.title}
          </Heading>
          {product.productType ? <p className="mt-2 text-eyebrow font-medium uppercase tracking-eyebrow text-ink-muted">{product.productType}</p> : null}

          <div className="mt-6">
            <ProductPurchase
              title={product.title}
              options={product.options}
              variants={product.variants}
              basePrice={priceFrom(product)}
              installments={installments}
            />
          </div>

          <div className="mt-6">
            <RingSizeDialog productTitle={product.title} />
          </div>

          {stoneDetails.length ? (
            <div className="mt-10 border-t border-line pt-8">
              <Heading level={2} size="h4">
                Stone Details
              </Heading>
              <ul className="mt-4 space-y-2 text-ink-muted">
                {stoneDetails.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {product.descriptionHtml ? (
            <div className="mt-10 border-t border-line pt-8">
              <Heading level={2} size="h4">
                Description
              </Heading>
              <div className="mt-4 space-y-4 text-ink-muted" dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} />
            </div>
          ) : null}

          <ul className="mt-10 grid gap-4 border-t border-line pt-8 sm:grid-cols-3" aria-label="Our promise">
            {trust.map((item) => (
              <li key={item.text} className="flex items-center gap-3 text-small sm:flex-col sm:text-center">
                <Icon name={item.icon} className="size-8 text-brand" />
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

async function Related({ params }: Pick<PageProps<"/products/[handle]">, "params">) {
  const { handle } = await params;
  if (handle === PLACEHOLDER) return null;
  const [product, related] = await Promise.all([
    withFallback(() => getProduct(handle), null, "related product"),
    withFallback(() => getRelatedProducts(handle, 8), [], "related products"),
  ]);
  if (!related.length) return null;
  const title = product?.collection ? `More from ${product.collection.title}` : "You May Also Like";
  return (
    <section aria-labelledby="related-title" className="pb-section">
      <TitleWithRules id="related-title" title={title} />
      <ProductCarousel label={title} products={related} />
    </section>
  );
}

function ProductFallback() {
  return (
    <Container className="grid gap-10 py-16 lg:grid-cols-2" aria-hidden="true">
      <div className="aspect-square bg-cream" />
      <div className="space-y-6 pt-6">
        <div className="h-12 w-2/3 bg-cream" />
        <div className="h-6 w-1/3 bg-cream" />
        <div className="h-control w-full bg-cream" />
      </div>
    </Container>
  );
}

export default function ProductPage({ params }: PageProps<"/products/[handle]">) {
  return (
    <main id="main">
      <Suspense fallback={<ProductFallback />}>
        <ProductDetails params={params} />
      </Suspense>
      <Suspense fallback={null}>
        <Related params={params} />
      </Suspense>
    </main>
  );
}
