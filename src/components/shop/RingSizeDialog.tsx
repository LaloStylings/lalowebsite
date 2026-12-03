"use client";

import { useId, useState, type FormEvent } from "react";
import { Button, Dialog, EMAIL_PATTERN, errorProps, Field, Heading, Input, Select } from "@/components/ui";

const sizes = ["5", "5.5", "9.5", "10", "Other..."];

/** Product page link "Can’t find your ring size?..." and its popup form ("Let's Find Your Perfect Fit"). */
export function RingSizeDialog({ productTitle }: { productTitle: string }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState(sizes[0]);
  const [emailError, setEmailError] = useState<string>();
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    if (!EMAIL_PATTERN.test(email)) {
      setEmailError("Please enter a valid email.");
      return;
    }
    setEmailError(undefined);
    // TODO: send name, email, phone, ring size and product (`productTitle`) to the team inbox or CRM.
    setSent(true);
  }

  const f = (name: string) => `${id}-${name}`;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-left text-small text-ink-muted underline decoration-1 underline-offset-4 transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe"
      >
        <strong className="font-medium">Can’t find your ring size?</strong> Contact our team, we can custom-make it just
        for you.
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
          {sent ? (
            <p role="status" className="font-medium">
              Thank you. A member of our team will be in touch soon.
            </p>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <input type="hidden" name="product" value={productTitle} />
              <Field id={f("name")} label="Your Name">
                <Input id={f("name")} name="name" autoComplete="name" placeholder="Your Name" />
              </Field>
              <Field id={f("email")} label="Email" error={emailError}>
                <Input
                  id={f("email")}
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Email"
                  required
                  {...errorProps(f("email"), emailError)}
                />
              </Field>
              <Field id={f("phone")} label="Phone">
                <Input id={f("phone")} name="phone" type="tel" autoComplete="tel" placeholder="Phone" />
              </Field>
              <Field id={f("size")} label="Your Ring Size">
                <Select id={f("size")} name="size" value={size} onChange={(event) => setSize(event.target.value)}>
                  {sizes.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </Select>
              </Field>
              {size === "Other..." ? (
                <Field id={f("custom-size")} label="Enter your ring size" hideLabel>
                  <Input id={f("custom-size")} name="customSize" placeholder="Enter your ring size" />
                </Field>
              ) : null}
              <Button type="submit" className="w-full">
                Send
              </Button>
            </form>
          )}
        </div>
      </Dialog>
    </>
  );
}
