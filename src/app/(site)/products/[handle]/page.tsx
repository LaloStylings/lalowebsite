import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { cacheLife } from "next/cache";
import { Suspense } from "react";
import { TitleWithRules } from "@/components/sections/shared/TitleWithRules";
import { ProductCarousel } from "@/components/shop/ProductCarousel";
import { ProductGallery } from "@/components/shop/ProductGallery";
import { Breadcrumbs } from "@/components/shop/ProductListing";
import { ProductPurchase } from "@/components/shop/ProductPurchase";
import { RingSizeDialog } from "@/components/shop/RingSizeDialog";
import { Accordion, Container, Divider, Heading } from "@/components/ui";
import { withFallback } from "@/lib/collections";
import { metafieldParagraphs } from "@/lib/metafield";
import { formatPrice, getProduct, getProducts, getRelatedProducts, type Product } from "@/lib/shopify";
import { siteUrl } from "@/lib/site";

/** Placeholder so the route builds without Shopify credentials (Cache Components needs at least one param). */
const PLACEHOLDER = "__placeholder__";

export async function generateStaticParams() {
  const products = await withFallback(() => getProducts({ first: 50 }), [], "product static params");
  const handles = products.map((p) => p.handle);
  return (handles.length ? handles : [PLACEHOLDER]).map((handle) => ({ handle }));
}

export async function generateMetadata({ params }: PageProps<"/products/[handle]">): Promise<Metadata> {
  "use cache";
  cacheLife("hours");
  const { handle } = await params;
  const product = handle === PLACEHOLDER ? null : await withFallback(() => getProduct(handle), null, "product metadata");
  if (!product) return {};
  const image = product.featuredImage;
  return {
    title: product.seo.title ?? product.title,
    description: product.seo.description ?? undefined,
    openGraph: image ? { images: [{ url: image.url, width: image.width ?? undefined, height: image.height ?? undefined }] } : undefined,
  };
}

const benefits = [
  { icon: "/images/product/icon-made-in-usa.png", text: "Proudly Made in the USA" },
  { icon: "/images/product/icon-center-stone.png", text: "Price includes center stone" },
  { icon: "/images/product/icon-solid-gold.png", text: "Made with Solid Gold" },
];

function shareLinks(product: Product) {
  const url = encodeURIComponent(`${siteUrl}/products/${product.handle}`);
  const text = encodeURIComponent(product.title);
  const media = encodeURIComponent(product.featuredImage?.url ?? "");
  return [
    { label: "WhatsApp", href: `https://wa.me/?text=${text}%20${url}` },
    { label: "Pinterest", href: `https://pinterest.com/pin/create/button/?url=${url}&media=${media}&description=${text}` },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${url}` },
    { label: "Telegram", href: `https://t.me/share/url?url=${url}&text=${text}` },
  ];
}

function priceLabel(product: Product) {
  const { minVariantPrice: min, maxVariantPrice: max } = product.priceRange;
  return min.amount === max.amount ? formatPrice(min) : `${formatPrice(min)} – ${formatPrice(max)}`;
}

async function ProductDetails({ params }: Pick<PageProps<"/products/[handle]">, "params">) {
  const { handle } = await params;
  if (handle === PLACEHOLDER) notFound();
  const product = await getProduct(handle);
  if (!product) notFound();

  const sku = product.variants.find((v) => v.sku)?.sku;
  const features = metafieldParagraphs(product.stoneDetails);
  const images = product.images.length ? product.images : product.featuredImage ? [product.featuredImage] : [];

  return (
    <section aria-labelledby="product-title" className="pb-section">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <ProductGallery images={images} title={product.title} />
          <Breadcrumbs
            className="mt-6 px-gutter lg:pl-gutter"
            items={[{ label: "Home", href: "/" }, { label: "Products", href: "/collections" }, { label: product.title }]}
          />
        </div>

        <div className="px-gutter lg:pt-12 lg:pl-0">
          <Heading level={1} size="h1" id="product-title">
            {product.title}
          </Heading>
          <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-small">
            {sku ? (
              <div className="flex gap-2">
                <dt className="font-medium">Sku:</dt>
                <dd>{sku}</dd>
              </div>
            ) : null}
            {product.productType ? (
              <div className="flex gap-2">
                <dt className="font-medium">Type:</dt>
                <dd>{product.productType}</dd>
              </div>
            ) : null}
          </dl>
          <p className="mt-6 font-display text-h3 text-brand">{priceLabel(product)}</p>
          <Divider className="my-8" />

          <Heading level={2} size="h4">
            Description
          </Heading>
          {product.descriptionHtml ? (
            <div className="mt-4 space-y-4" dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} />
          ) : null}
          <ul className="mt-6 space-y-3">
            {benefits.map((benefit) => (
              <li key={benefit.text} className="flex items-center gap-4 text-small text-ink-muted">
                <Image src={benefit.icon} alt="" width={512} height={512} className="size-10" />
                {benefit.text}
              </li>
            ))}
          </ul>

          {features.length ? (
            <Accordion
              className="mt-8"
              items={[
                {
                  id: "features",
                  title: "Features",
                  content: (
                    <div className="space-y-2 text-ink-muted">
                      {features.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                  ),
                },
              ]}
            />
          ) : null}

          <div className="mt-8">
            <ProductPurchase title={product.title} options={product.options} variants={product.variants} />
          </div>

          <div className="mt-6">
            <RingSizeDialog productTitle={product.title} />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
            <p className="font-medium">Share</p>
            {shareLinks(product).map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-small text-ink-muted underline decoration-1 underline-offset-4 transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

async function Related({ params }: Pick<PageProps<"/products/[handle]">, "params">) {
  const { handle } = await params;
  if (handle === PLACEHOLDER) return null;
  const related = await withFallback(() => getRelatedProducts(handle, 10), [], "related products");
  if (!related.length) return null;
  return (
    <section aria-labelledby="related-title" className="pb-section">
      <TitleWithRules id="related-title" title="New Arrivals" />
      <ProductCarousel label="New arrivals" products={related} />
    </section>
  );
}

function ProductFallback() {
  return (
    <Container className="grid gap-10 pb-section lg:grid-cols-2" aria-hidden="true">
      <div className="aspect-square bg-cream" />
      <div className="space-y-6 pt-12">
        <div className="h-12 w-2/3 bg-cream" />
        <div className="h-6 w-1/3 bg-cream" />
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
