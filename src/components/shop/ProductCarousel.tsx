import { Carousel, Container } from "@/components/ui";
import { getDictionary } from "@/i18n/dictionaries";
import { Link } from "@/i18n/client";
import type { ProductSummary } from "@/lib/shopify";
import { ProductCard } from "./ProductCard";

type ProductCarouselProps = {
  /** Heading text, e.g. "New Arrivals". */
  title: string;
  /** id of the heading, for the section's aria-labelledby. */
  titleId: string;
  products: ProductSummary[];
  /** "View All" link; omitted when there is no listing to point to. */
  viewAllHref?: string;
};

/**
 * Product row (Roberto Coin style): title with a short rule on the left and "View All" on the
 * right, aligned to the container; the cards run past the container to the right edge of the
 * screen. 3 cards and part of the 4th on desktop, 2 and part of the 3rd on tablet, 1 and part of
 * the 2nd on mobile.
 */
export async function ProductCarousel({ title, titleId, products, viewAllHref }: ProductCarouselProps) {
  const { card } = await getDictionary();
  return (
    <div>
      <Container className="mb-8 flex items-end justify-between gap-6 md:mb-10">
        <h2 id={titleId} className="border-b border-ink pb-3 text-small font-medium uppercase tracking-eyebrow text-ink md:text-menu">
          {title}
        </h2>
        {viewAllHref ? (
          <Link
            href={viewAllHref}
            className="shrink-0 pb-3 text-button font-medium uppercase tracking-button text-ink underline decoration-1 underline-offset-6 transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe"
          >
            {card.viewAll}
          </Link>
        ) : null}
      </Container>
      <Carousel
        label={title}
        controls="edge"
        bleed
        gapClassName="gap-3"
        slideClassName="w-[calc((100%-0.75rem)/1.25)] md:w-[calc((100%-1.5rem)/2.3)] lg:w-[calc((100%-2.25rem)/3.3)]"
      >
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            priority={index === 0}
            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 43vw, 80vw"
          />
        ))}
      </Carousel>
    </div>
  );
}
