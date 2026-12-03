"use client";

import { useId, useState } from "react";
import { Button, Field, Input, Select } from "@/components/ui";
import { formatPrice } from "@/lib/shopify/format";
import type { ProductOption, ProductVariant } from "@/lib/shopify/types";

type ProductPurchaseProps = {
  title: string;
  options: ProductOption[];
  variants: ProductVariant[];
};

/** Shopify's placeholder option for products without real options. */
const isDefaultOption = (option: ProductOption) => option.name === "Title" && option.values.length === 1;

/**
 * Variant selectors ("Choose an option", as on the current site), quantity and "Add to cart".
 * The button stays disabled until every option is chosen and the variant is available.
 */
export function ProductPurchase({ title, options, variants }: ProductPurchaseProps) {
  const id = useId();
  const realOptions = options.filter((option) => !isDefaultOption(option));
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);

  const complete = realOptions.every((option) => selected[option.name]);
  const variant =
    realOptions.length === 0
      ? variants[0]
      : complete
        ? variants.find((v) => v.selectedOptions.every((o) => selected[o.name] === o.value))
        : undefined;
  const available = Boolean(variant?.availableForSale);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        // TODO: add `variant.id` x `quantity` to the Shopify cart (Storefront Cart API) once the cart is built.
      }}
      className="space-y-5"
    >
      {realOptions.map((option) => (
        <Field key={option.name} id={`${id}-${option.name}`} label={option.name} inline>
          <Select
            id={`${id}-${option.name}`}
            value={selected[option.name] ?? ""}
            onChange={(event) => setSelected((prev) => ({ ...prev, [option.name]: event.target.value }))}
            className="sm:col-span-3"
          >
            <option value="">Choose an option</option>
            {option.values.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </Select>
        </Field>
      ))}

      {variant && complete && realOptions.length > 0 ? (
        <p className="text-small" aria-live="polite">
          {formatPrice(variant.price)}
          {available ? "" : " · Out of stock"}
        </p>
      ) : null}

      <div className="flex gap-3">
        <label htmlFor={`${id}-qty`} className="sr-only">
          {title} quantity
        </label>
        <div className="w-20 shrink-0">
          <Input
            id={`${id}-qty`}
            type="number"
            min={1}
            value={quantity}
            onChange={(event) => setQuantity(Math.max(1, Number(event.target.value) || 1))}
            className="text-center"
          />
        </div>
        <Button type="submit" disabled={!available} className="flex-1">
          Add to cart
        </Button>
      </div>
    </form>
  );
}
