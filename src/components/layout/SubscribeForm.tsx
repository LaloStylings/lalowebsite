"use client";

import { useId, useState, type FormEvent } from "react";
import { Button, EMAIL_PATTERN, errorProps, Field, Input } from "@/components/ui";

/** Footer newsletter form (UI and validation only). */
export function SubscribeForm() {
  const id = useId();
  const [error, setError] = useState<string>();
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    if (!EMAIL_PATTERN.test(email)) {
      setError("Please enter a valid email.");
      return;
    }
    setError(undefined);
    // TODO: connect to the email marketing provider (e.g. Shopify customer marketing or Klaviyo).
    setSent(true);
  }

  if (sent) {
    return (
      <p role="status" className="text-small">
        Thank you for subscribing.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex w-full max-w-xl flex-col gap-3 sm:flex-row sm:items-start">
      <Field id={`${id}-email`} label="Email" hideLabel error={error} className="flex-1">
        <Input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          required
          {...errorProps(`${id}-email`, error)}
        />
      </Field>
      <Button type="submit" variant="primary">
        Subscribe
      </Button>
    </form>
  );
}
