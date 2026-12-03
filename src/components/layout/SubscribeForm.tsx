"use client";

import { useId, type FormEvent } from "react";
import { FormMessage, Honeypot } from "@/components/forms/Honeypot";
import { field, useInquiry } from "@/components/forms/useInquiry";
import { Button, errorProps, Field, Input } from "@/components/ui";

/** Footer newsletter form, posted to /api/inquiry with type "newsletter". */
export function SubscribeForm() {
  const id = useId();
  const { status, errors, message, submit, submitting } = useInquiry();

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    void submit({ type: "newsletter", email: field(data, "email"), website: field(data, "website") });
  }

  if (status === "success") return <FormMessage tone="success">Thank you for subscribing.</FormMessage>;

  return (
    <form onSubmit={onSubmit} noValidate className="relative flex w-full max-w-xl flex-col gap-3 sm:flex-row sm:items-start">
      <Honeypot />
      <Field id={`${id}-email`} label="Email" hideLabel error={errors.email} className="flex-1">
        <Input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          required
          {...errorProps(`${id}-email`, errors.email)}
        />
      </Field>
      <Button type="submit" disabled={submitting}>
        {submitting ? "Subscribing…" : "Subscribe"}
      </Button>
      {message ? <FormMessage tone="error">{message}</FormMessage> : null}
    </form>
  );
}
