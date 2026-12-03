/** Alt text for a product photo: Shopify's alt if it is meaningful, otherwise a description from the product. */
export function productAlt(
  image: { altText: string | null } | null | undefined,
  product: { title: string; productType?: string },
  detail?: string,
): string {
  const alt = image?.altText?.trim();
  if (alt && !/^(img|dsc|image|photo)[\s_-]*\d+/i.test(alt) && alt.toLowerCase() !== product.title.toLowerCase()) return alt;
  const kind = product.productType?.trim() ? product.productType.trim().toLowerCase() : "fine jewelry";
  return `${product.title}, ${kind} by Lalo Stylings${detail ? `, ${detail}` : ""}`;
}
