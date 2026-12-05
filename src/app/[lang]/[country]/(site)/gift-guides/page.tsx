import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { Container, Heading, Icon } from "@/components/ui";
import { Link } from "@/i18n/client";
import { dictionaryFor, getDictionary, getLocale, href } from "@/i18n/dictionaries";
import { alternates } from "@/i18n/metadata";
import { cx } from "@/lib/cx";
import { activeGiftGuides } from "@/lib/giftGuides";
import { pageShopContext } from "@/lib/shopify/context";
import { giftGuideHref } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { meta } = dictionaryFor(locale);
  return { title: meta.giftGuides.title, description: meta.giftGuides.description, alternates: alternates(locale, "/gift-guides") };
}

/**
 * Gift guides index. With one active guide it redirects (307) to it, with none to /collections;
 * with several it lists them, one card each (image, title and link).
 */
export default async function GiftGuidesPage() {
  // The context is read here and passed in: read inside the cached query it would fail the prerender.
  const guides = await activeGiftGuides(await pageShopContext());
  if (guides.length === 0) redirect(await href("/collections"));
  if (guides.length === 1) redirect(await href(giftGuideHref(guides[0].slug)));
  const { giftGuides: t } = await getDictionary();

  return (
    <main id="main">
      <Container className="pt-12 pb-section md:pt-16">
        <Heading level={1} className="text-center">
          {t.title}
        </Heading>
        <p className="mx-auto mt-4 max-w-xl text-center text-ink-muted">{t.intro}</p>
        {/* Three columns from three guides on; with two, a centered pair without an empty column */}
        <ul className={cx("mt-12 grid gap-x-3 gap-y-12 sm:grid-cols-2", guides.length >= 3 ? "lg:grid-cols-3" : "mx-auto max-w-4xl")}>
          {guides.map((guide) => (
            <li key={guide.slug}>
              <Link
                href={giftGuideHref(guide.slug)}
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-taupe"
              >
                <span className="relative block aspect-4/5 overflow-hidden bg-brand">
                  {guide.image ? (
                    <Image
                      src={guide.image.url}
                      alt={guide.image.altText ?? ""}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform group-hover:scale-105"
                    />
                  ) : null}
                </span>
                <span className="mt-5 flex items-center justify-between gap-4">
                  <span className="font-display text-h3 uppercase tracking-heading text-brand">{guide.title}</span>
                  <Icon name="chevron-right" className="size-4 text-brand" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </main>
  );
}
