import Image from "next/image";
import { Container, Heading } from "@/components/ui";
import { getDictionary } from "@/i18n/dictionaries";
import type { Image as ShopifyImage } from "@/lib/shopify/types";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

type EditorialHeaderProps = {
  title: string;
  description?: string | null;
  hero: ShopifyImage;
  crumbs: Crumb[];
};

/**
 * Split cover of an editorial collection (in place of CollectionHeader).
 * Desktop: the hero photo on the left (60%, bleeding to the edge, 70vh), the name and story
 * centered on the right. Mobile: the photo (4:5) and the text below. Breadcrumbs under the cover.
 */
export async function EditorialHeader({ title, description, hero, crumbs }: EditorialHeaderProps) {
  const { listing } = await getDictionary();
  return (
    <section className="pb-10">
      <div className="lg:grid lg:grid-cols-[3fr_2fr] lg:items-center">
        <div className="relative aspect-4/5 bg-cream lg:aspect-auto lg:h-[70vh]">
          <Image src={hero.url} alt={hero.altText ?? ""} fill priority sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
        </div>
        <div className="px-gutter py-12 text-center lg:py-16">
          <Heading level={1} size="display">
            {title}
          </Heading>
          {description ? <p className="mx-auto mt-6 max-w-[38ch] text-ink-muted">{description}</p> : null}
        </div>
      </div>
      <Container>
        <Breadcrumbs items={crumbs} label={listing.breadcrumb} className="pt-6 lg:pt-8" />
      </Container>
    </section>
  );
}
