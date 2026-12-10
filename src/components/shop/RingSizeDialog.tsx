"use client";

import { useId, useState, type FormEvent } from "react";
import { FormMessage, Honeypot } from "@/components/forms/Honeypot";
import { field, useInquiry } from "@/components/forms/useInquiry";
import { Button, Dialog, errorProps, Field, Heading, Input, Select } from "@/components/ui";
import { useI18n } from "@/i18n/client";
import { pushEvent } from "@/lib/analytics";

/** Values sent to the CRM; "Other..." shows a free field (label from the dictionary). */
const OTHER = "Other...";
const sizes = ["5", "5.5", "9.5", "10", OTHER];

/** "Can't find your ring size?" link and its popup form, posted to /api/inquiry (type "ring-size"). */
export function RingSizeDialog({ productTitle }: { productTitle: string }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState(sizes[0]);
  const { status, errors, message, submit, submitting } = useInquiry();
  const { dict } = useI18n();
  const t = dict.product.ringSize;
  const f2 = dict.forms;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    void submit({
      type: "ring-size",
      name: field(data, "name"),
      email: field(data, "email"),
      phone: field(data, "phone"),
      ringSize: size === OTHER ? field(data, "customSize") || "Other" : size,
      product: productTitle,
      website: field(data, "website"),
    }).then((ok) => ok && pushEvent("generate_lead", { form_type: "ring_size" }));
  }

  const f = (name: string) => `${id}-${name}`;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-left text-small text-ink-muted underline decoration-1 underline-offset-4 transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe"
      >
        {t.link}
      </button>
      <Dialog open={open} onClose={() => setOpen(false)} label={t.title}>
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <Heading level={2} size="h2">
              {t.title}
            </Heading>
            <p className="mt-6">
              {t.text}
            </p>
          </div>
          {status === "success" ? (
            <FormMessage tone="success">{t.success}</FormMessage>
          ) : (
            <form onSubmit={onSubmit} noValidate className="relative space-y-5">
              <Honeypot />
              <Field id={f("name")} label={t.name}>
                <Input id={f("name")} name="name" autoComplete="name" />
              </Field>
              <Field id={f("email")} label={f2.email} error={errors.email}>
                <Input id={f("email")} name="email" type="email" autoComplete="email" required {...errorProps(f("email"), errors.email)} />
              </Field>
              <Field id={f("phone")} label={f2.phone}>
                <Input id={f("phone")} name="phone" type="tel" autoComplete="tel" />
              </Field>
              <Field id={f("size")} label={t.size}>
                <Select id={f("size")} value={size} onChange={(event) => setSize(event.target.value)}>
                  {sizes.map((s) => (
                    <option key={s} value={s}>
                      {s === OTHER ? t.other : s}
                    </option>
                  ))}
                </Select>
              </Field>
              {size === OTHER ? (
                <Field id={f("custom-size")} label={t.customSize}>
                  <Input id={f("custom-size")} name="customSize" />
                </Field>
              ) : null}
              {message ? <FormMessage tone="error">{message}</FormMessage> : null}
              <Button type="submit" disabled={submitting} className="w-full">
                {submitting ? f2.sending : f2.send}
              </Button>
            </form>
          )}
        </div>
      </Dialog>
    </>
  );
}
