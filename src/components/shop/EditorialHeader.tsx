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
 * Cover of an editorial collection (in place of CollectionHeader): the hero photo full width
 * (desktop 80vh, at least 560px; mobile 4:5) with the name and story centered over it, in cream on a
 * soft radial veil behind the text only. Breadcrumbs under the cover.
 */
export async function EditorialHeader({ title, description, hero, crumbs }: EditorialHeaderProps) {
  const { listing } = await getDictionary();
  return (
    <section className="pb-10">
      <div className="relative aspect-4/5 overflow-hidden bg-cream lg:aspect-auto lg:h-[80vh] lg:min-h-[560px]">
        <Image src={hero.url} alt={hero.altText ?? ""} fill priority sizes="100vw" className="object-cover" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_center,rgb(0_0_0/0.32),rgb(0_0_0/0.16)_55%,transparent_100%)]"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          {/* data-tone="brand" turns the Heading cream */}
          <div data-tone="brand" className="w-[86%] text-center text-cream lg:w-full lg:max-w-[560px]">
            <Heading level={1} size="display" className="text-balance">
              {title}
            </Heading>
            {description ? <p className="mt-5 text-balance">{description}</p> : null}
          </div>
        </div>
      </div>
      <Container>
        <Breadcrumbs items={crumbs} label={listing.breadcrumb} className="pt-6 lg:pt-8" />
      </Container>
    </section>
  );
}
