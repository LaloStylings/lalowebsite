import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { CollectionBrowser } from "@/components/shop/CollectionBrowser";
import { Container, Heading } from "@/components/ui";
import { dictionaryFor, getLocale, href } from "@/i18n/dictionaries";
import { fmt } from "@/i18n/format";
import { alternates } from "@/i18n/metadata";
import { withFallback } from "@/lib/collections";
import { listingFilters } from "@/lib/facets";
import { activeGiftGuide } from "@/lib/giftGuides";
import { getCollection, getCollectionProducts, getGiftGuides } from "@/lib/shopify";
import { giftGuideHref } from "@/lib/site";

/** Placeholder so the route builds when no guide is active (Cache Components needs at least one param). */
const PLACEHOLDER = "__placeholder__";

/**
 * Every guide in Shopify, active or not: an inactive one is prerendered as its redirect, so even
 * the first visit to an expired guide gets a real 307 (a slug that is not a guide at all gets the
 * redirect on its first visit too, but as a client-side navigation, and a 307 from then on).
 */
export async function generateStaticParams() {
  const guides = await withFallback(() => getGiftGuides(), [], "gift guide params");
  return (guides.length ? guides.map((guide) => guide.slug) : [PLACEHOLDER]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[country]/gift-guides/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const guide = slug === PLACEHOLDER ? null : await activeGiftGuide(slug);
  if (!guide) return {};
  const locale = await getLocale();
  const { meta } = dictionaryFor(locale);
  const title = guide.seo.title ?? guide.title;
  const description = guide.seo.description ?? (guide.description || fmt(meta.giftGuide.description, { title: guide.title }));
  return {
    title,
    description,
    alternates: alternates(locale, giftGuideHref(guide.slug)),
    openGraph: { title, description, images: guide.image ? [{ url: guide.image.url }] : undefined },
  };
}

/**
 * A gift guide (a "gift-guide-<slug>" collection in Shopify): a full-width banner with the
 * collection image under a dark layer (plain brand green without one), its title and description,
 * then its pieces in the collection's manual order with the same filters as any collection.
 * A guide that is not active (outside its dates, without pieces) or does not exist redirects
 * (307) to /collections.
 */
export default async function GiftGuidePage({ params }: PageProps<"/[lang]/[country]/gift-guides/[slug]">) {
  const { slug } = await params;
  const guide = slug === PLACEHOLDER ? null : await activeGiftGuide(slug);
  if (!guide) redirect(await href("/collections"));

  const [data, collection] = await Promise.all([
    withFallback(() => getCollectionProducts(guide.handle, "MANUAL"), null, "gift guide products"),
    withFallback(() => getCollection(guide.handle, { first: 1 }), null, "gift guide filters"),
  ]);
  const products = data?.products ?? [];
  if (!products.length) redirect(await href("/collections"));

  return (
    <main id="main">
      <section
        aria-labelledby="guide-title"
        data-tone="brand"
        className="relative flex aspect-4/5 items-center justify-center overflow-hidden bg-brand text-cream md:aspect-banner"
      >
        {guide.image ? (
          <>
            <Image src={guide.image.url} alt="" fill preload sizes="100vw" className="object-cover" />
            {/* System dark layer: keeps the cream title and line at AA over any photo */}
            <div aria-hidden="true" className="absolute inset-0 bg-ink/50" />
          </>
        ) : null}
        <Container className="relative text-center">
          <Heading level={1} id="guide-title">
            {guide.title}
          </Heading>
          {guide.description ? <p className="mx-auto mt-4 max-w-xl text-body md:text-h4">{guide.description}</p> : null}
        </Container>
      </section>

      <Container className="pt-12 pb-section md:pt-16">
        <CollectionBrowser products={products} defaultSort="featured" filters={listingFilters(collection?.filters ?? [])} />
      </Container>
    </main>
  );
}
