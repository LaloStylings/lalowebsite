import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/shop/Breadcrumbs";
import { ProductCarousel } from "@/components/shop/ProductCarousel";
import { ProductGallery } from "@/components/shop/ProductGallery";
import { ProductPurchase } from "@/components/shop/ProductPurchase";
import { RingSizeDialog } from "@/components/shop/RingSizeDialog";
import { Container, Heading, Icon, type IconName } from "@/components/ui";
import { localizePath, type Locale } from "@/i18n/config";
import { collectionName } from "@/i18n/collections";
import { dictionaryFor, getLocale } from "@/i18n/dictionaries";
import type { Dictionary } from "@/i18n/en";
import { fmt } from "@/i18n/format";
import { alternates } from "@/i18n/metadata";
import { productAlt } from "@/lib/alt";
import { priceFrom } from "@/lib/price";
import { withFallback } from "@/lib/collections";
import { metafieldParagraphs } from "@/lib/metafield";
import { getAllProducts, getInstallments, getProduct, getRelatedProducts, type Product } from "@/lib/shopify";
import { RING_SIZES } from "@/lib/shopify/constants";
import { isRingProduct } from "@/lib/ringSize";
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
function seoTitle(product: Product, t: Dictionary["meta"]["product"]): string {
  if (product.seo.title) return product.seo.title;
  const kind = product.productType || t.fallbackKind;
  const metal = material(product);
  return fmt(metal ? t.titleWithMetal : t.title, { title: product.title, kind, metal: metal ?? "" });
}

/** Plain text of the description (for meta description and structured data). */
function plainDescription(product: Product): string {
  return product.descriptionHtml.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function seoDescription(product: Product, t: Dictionary): string {
  if (product.seo.description) return product.seo.description;
  const details = [plainDescription(product), ...metafieldParagraphs(product.stoneDetails)].filter(Boolean).join(" ");
  const kind = product.productType ? product.productType.toLowerCase() : t.common.fineJewelry;
  const base = details || fmt(t.meta.product.fallbackDescription, { title: product.title, kind });
  return base.length > 158 ? `${base.slice(0, 155).replace(/\s+\S*$/, "")}…` : base;
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[country]/products/[handle]">): Promise<Metadata> {
  "use cache";
  cacheLife("hours");
  const { handle } = await params;
  if (handle === PLACEHOLDER) return {};
  const locale = await getLocale();
  const dict = dictionaryFor(locale);
  const product = await withFallback(() => getProduct(handle), null, "product metadata");
  if (!product) return {};
  const title = seoTitle(product, dict.meta.product);
  const description = seoDescription(product, dict);
  const image = product.featuredImage;
  return {
    title,
    description,
    alternates: alternates(locale, `/products/${handle}`),
    openGraph: {
      title,
      description,
      images: image ? [{ url: image.url, width: image.width ?? undefined, height: image.height ?? undefined, alt: productAlt(image, product, dict.common) }] : undefined,
    },
  };
}

const trust = ["usa", "certificate", "handcrafted"] as const satisfies readonly IconName[];

function productJsonLd(product: Product, description: string, locale: Locale) {
  const offers = product.variants.map((variant) => ({
    "@type": "Offer",
    sku: variant.sku || undefined,
    price: Number(variant.price.amount).toFixed(2),
    priceCurrency: variant.price.currencyCode,
    availability: variant.availableForSale ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    url: `${siteUrl}${localizePath(locale, `/products/${product.handle}`)}`,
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

async function ProductDetails({ params }: Pick<PageProps<"/[lang]/[country]/products/[handle]">, "params">) {
  const { handle } = await params;
  if (handle === PLACEHOLDER) notFound();
  const locale = await getLocale();
  const dict = dictionaryFor(locale);
  const t = dict.product;
  const product = await getProduct(handle);
  if (!product) redirect(localizePath(locale, "/collections"));
  const installments = await getInstallments(handle);

  const stoneDetails = metafieldParagraphs(product.stoneDetails);
  const images = (product.images.length ? product.images : product.featuredImage ? [product.featuredImage] : []).map((image, i) => ({
    ...image,
    alt: productAlt(image, product, dict.common, i > 0 ? fmt(dict.common.productView, { n: i + 1 }) : undefined),
  }));
  const description = plainDescription(product);
  const collection = product.collection;

  return (
    <section aria-labelledby="product-title" className="pb-section">
      <JsonLd data={productJsonLd(product, description || stoneDetails.join(" ") || product.title, locale)} />
      <Container>
        <Breadcrumbs
          className="py-6"
          label={dict.listing.breadcrumb}
          items={[
            { label: dict.common.home, href: "/" },
            collection ? { label: collectionName(collection.handle, collection.title, dict.nav), href: `/collections/${collection.handle}` } : { label: dict.common.shop, href: "/collections" },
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
              handle={product.handle}
              productId={product.id}
              productType={product.productType}
              title={product.title}
              options={product.options}
              variants={product.variants}
              basePrice={priceFrom(product, dict.common.priceFrom)}
              installments={installments}
              ringSizes={isRingProduct(product.productType) ? RING_SIZES : undefined}
              readyToShipSize={product.readyToShipSize?.value ?? null}
            />
          </div>

          <div className="mt-6">
            <RingSizeDialog productTitle={product.title} />
          </div>

          {stoneDetails.length ? (
            <div className="mt-10 border-t border-line pt-8">
              <Heading level={2} size="h4">
                {t.stoneDetails}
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
                {t.description}
              </Heading>
              <div className="mt-4 space-y-4 text-ink-muted" dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} />
            </div>
          ) : null}

          <ul className="mt-10 grid gap-4 border-t border-line pt-8 sm:grid-cols-3" aria-label={t.promise}>
            {trust.map((icon) => (
              <li key={icon} className="flex items-center gap-3 text-small sm:flex-col sm:text-center">
                <Icon name={icon} className="size-8 text-brand" />
                {t.trust[icon]}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

async function Related({ params }: Pick<PageProps<"/[lang]/[country]/products/[handle]">, "params">) {
  const { handle } = await params;
  if (handle === PLACEHOLDER) return null;
  const [product, related] = await Promise.all([
    withFallback(() => getProduct(handle), null, "related product"),
    withFallback(() => getRelatedProducts(handle, 8), [], "related products"),
  ]);
  if (!related.length) return null;
  const { product: t, nav } = dictionaryFor(await getLocale());
  const title = product?.collection
    ? fmt(t.moreFrom, { collection: collectionName(product.collection.handle, product.collection.title, nav) })
    : t.youMayAlsoLike;
  return (
    <section aria-labelledby="related-title" className="pb-section">
      <ProductCarousel
        title={title}
        titleId="related-title"
        products={related}
        viewAllHref={product?.collection ? `/collections/${product.collection.handle}` : "/collections"}
      />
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

export default function ProductPage({ params }: PageProps<"/[lang]/[country]/products/[handle]">) {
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
