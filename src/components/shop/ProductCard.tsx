import Image from "next/image";
import Link from "next/link";
import { formatPrice, type ProductSummary } from "@/lib/shopify";

type ProductCardProps = {
  product: ProductSummary;
  /** `sizes` hint for the image, matching the grid or carousel it lives in. */
  sizes?: string;
};

/** Product tile: square photo, name, secondary line (product type) and price. Links to the product page. */
export function ProductCard({ product, sizes = "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 100vw" }: ProductCardProps) {
  const image = product.featuredImage;
  return (
    <Link
      href={`/products/${product.handle}`}
      className="group block h-full border border-line bg-white transition-colors hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe"
    >
      <div className="aspect-square overflow-hidden border-b border-line bg-white">
        {image ? (
          <Image
            src={image.url}
            alt={image.altText ?? product.title}
            width={image.width ?? 800}
            height={image.height ?? 800}
            sizes={sizes}
            className="size-full object-cover transition-transform group-hover:scale-105"
          />
        ) : null}
      </div>
      <div className="px-5 py-4">
        <h3 className="font-display text-h4 uppercase tracking-heading text-brand">{product.title}</h3>
        {product.productType ? (
          <p className="mt-1 text-eyebrow uppercase tracking-eyebrow text-ink-muted">{product.productType}</p>
        ) : null}
        <p className="mt-2 text-small font-medium text-brand">{formatPrice(product.priceRange.minVariantPrice)}</p>
      </div>
    </Link>
  );
}
