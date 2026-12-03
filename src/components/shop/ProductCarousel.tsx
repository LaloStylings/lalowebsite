import { Carousel, Container } from "@/components/ui";
import type { ProductSummary } from "@/lib/shopify";
import { ProductCard } from "./ProductCard";

type ProductCarouselProps = {
  label: string;
  products: ProductSummary[];
};

/** Horizontal product carousel: most of one card on mobile, 2 on small tablets, 3 on tablet, 4 on desktop. */
export function ProductCarousel({ label, products }: ProductCarouselProps) {
  return (
    <Container>
      <Carousel label={label} className="-mx-3" slideClassName="w-4/5 px-3 sm:w-1/2 md:w-1/3 lg:w-1/4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 80vw" />
        ))}
      </Carousel>
    </Container>
  );
}
