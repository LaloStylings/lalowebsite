import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/shopify/format";
import type { ProductSummary } from "@/lib/shopify/types";
import { productAlt } from "@/lib/alt";
import { cx } from "@/lib/cx";

/** "$2,775", or "From $2,450" when variants have different prices. */
export function priceFrom(product: Pick<ProductSummary, "priceRange">): string {
  const { minVariantPrice: min, maxVariantPrice: max } = product.priceRange;
  return Number(min.amount) === Number(max.amount) ? formatPrice(min) : `From ${formatPrice(min)}`;
}

type ProductCardProps = {
  product: ProductSummary;
  /** `sizes` hint for the image, matching the grid or carousel it lives in. */
  sizes?: string;
  priority?: boolean;
};

/** Product tile: square photo (second photo on hover), name and price. Links to the product page. */
export function ProductCard({ product, sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw", priority }: ProductCardProps) {
  const image = product.featuredImage;
  const hover = product.hoverImage;
  return (
    <Link
      href={`/products/${product.handle}`}
      className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-taupe"
    >
      <div className="relative aspect-square overflow-hidden border border-line bg-white">
        {image ? (
          <Image
            src={image.url}
            alt={productAlt(image, product)}
            fill
            sizes={sizes}
            priority={priority}
            className={cx("object-cover transition-opacity", hover && "group-hover:opacity-0")}
          />
        ) : null}
        {hover ? (
          <Image
            src={hover.url}
            alt=""
            fill
            sizes={sizes}
            className="object-cover opacity-0 transition-opacity group-hover:opacity-100"
          />
        ) : null}
        {!product.availableForSale ? (
          <span className="absolute top-3 left-3 bg-white px-2 py-1 text-eyebrow font-medium uppercase tracking-eyebrow text-ink">
            Sold out
          </span>
        ) : null}
      </div>
      <div className="pt-4 text-center">
        <h3 className="font-display text-h4 uppercase tracking-heading text-brand">{product.title}</h3>
        <p className="mt-1 text-small text-ink">{priceFrom(product)}</p>
      </div>
    </Link>
  );
}
