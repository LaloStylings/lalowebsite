"use client";

import { useId, useState, type FormEvent } from "react";
import { FormMessage, Honeypot } from "@/components/forms/Honeypot";
import { field, useInquiry } from "@/components/forms/useInquiry";
import { Button, Dialog, errorProps, Field, Heading, Input, Select } from "@/components/ui";

const sizes = ["5", "5.5", "9.5", "10", "Other..."];

/** "Can't find your ring size?" link and its popup form, posted to /api/inquiry (type "ring-size"). */
export function RingSizeDialog({ productTitle }: { productTitle: string }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState(sizes[0]);
  const { status, errors, message, submit, submitting } = useInquiry();

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    void submit({
      type: "ring-size",
      name: field(data, "name"),
      email: field(data, "email"),
      phone: field(data, "phone"),
      ringSize: size === "Other..." ? field(data, "customSize") || "Other" : size,
      product: productTitle,
      website: field(data, "website"),
    });
  }

  const f = (name: string) => `${id}-${name}`;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-left text-small text-ink-muted underline decoration-1 underline-offset-4 transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe"
      >
        Can’t find your ring size? Contact our team, we can custom-make it just for you.
      </button>
      <Dialog open={open} onClose={() => setOpen(false)} label="Let's Find Your Perfect Fit">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <Heading level={2} size="h2">
              Let&apos;s Find Your Perfect Fit
            </Heading>
            <p className="mt-6">
              We love creating custom pieces! Because specialty sizes require a custom quote, please tell us what
              you’re looking for, and a member of our team will be in touch with a price and timeline.
            </p>
          </div>
          {status === "success" ? (
            <FormMessage tone="success">Thank you. A member of our team will be in touch soon.</FormMessage>
          ) : (
            <form onSubmit={onSubmit} noValidate className="relative space-y-5">
              <Honeypot />
              <Field id={f("name")} label="Your Name">
                <Input id={f("name")} name="name" autoComplete="name" />
              </Field>
              <Field id={f("email")} label="Email" error={errors.email}>
                <Input id={f("email")} name="email" type="email" autoComplete="email" required {...errorProps(f("email"), errors.email)} />
              </Field>
              <Field id={f("phone")} label="Phone">
                <Input id={f("phone")} name="phone" type="tel" autoComplete="tel" />
              </Field>
              <Field id={f("size")} label="Your Ring Size">
                <Select id={f("size")} value={size} onChange={(event) => setSize(event.target.value)}>
                  {sizes.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </Select>
              </Field>
              {size === "Other..." ? (
                <Field id={f("custom-size")} label="Enter your ring size">
                  <Input id={f("custom-size")} name="customSize" />
                </Field>
              ) : null}
              {message ? <FormMessage tone="error">{message}</FormMessage> : null}
              <Button type="submit" disabled={submitting} className="w-full">
                {submitting ? "Sending…" : "Send"}
              </Button>
            </form>
          )}
        </div>
      </Dialog>
    </>
  );
}
