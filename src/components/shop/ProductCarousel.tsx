import { Carousel } from "@/components/ui";
import type { ProductSummary } from "@/lib/shopify";
import { ProductCard } from "./ProductCard";

type ProductCarouselProps = {
  label: string;
  products: ProductSummary[];
};

/** Horizontal product carousel: 1 card on mobile, 3 on tablet, 5 on desktop (as on the current site). */
export function ProductCarousel({ label, products }: ProductCarouselProps) {
  return (
    <Carousel
      label={label}
      slideClassName="w-4/5 sm:w-1/2 md:w-1/3 lg:w-1/5"
      gapClassName="gap-0"
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 80vw"
        />
      ))}
    </Carousel>
  );
}
