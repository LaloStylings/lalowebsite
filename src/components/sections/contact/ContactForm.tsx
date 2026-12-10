"use client";

import { useId, type FormEvent } from "react";
import { FormMessage, Honeypot } from "@/components/forms/Honeypot";
import { field, useInquiry } from "@/components/forms/useInquiry";
import { Button, errorProps, Field, Input, Textarea } from "@/components/ui";
import { useI18n } from "@/i18n/client";
import { pushEvent } from "@/lib/analytics";

/** Contact form, posted to /api/inquiry with type "contact". */
export function ContactForm() {
  const id = useId();
  const { status, errors, message, submit, submitting } = useInquiry();
  const { dict } = useI18n();
  const t = dict.forms;
  const f = (name: string) => `${id}-${name}`;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    void submit({
      type: "contact",
      name: field(data, "name"),
      email: field(data, "email"),
      phone: field(data, "phone"),
      message: field(data, "message"),
      website: field(data, "website"),
    }).then((ok) => ok && pushEvent("generate_lead", { form_type: "contact" }));
  }

  if (status === "success") {
    return <FormMessage tone="success">{t.contact.success}</FormMessage>;
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-5 sm:grid-cols-2">
      <Honeypot />
      <Field id={f("name")} label={t.name} error={errors.name}>
        <Input id={f("name")} name="name" autoComplete="name" required {...errorProps(f("name"), errors.name)} />
      </Field>
      <Field id={f("email")} label={t.email} error={errors.email}>
        <Input id={f("email")} name="email" type="email" autoComplete="email" required {...errorProps(f("email"), errors.email)} />
      </Field>
      <Field id={f("phone")} label={t.phoneOptional} className="sm:col-span-2">
        <Input id={f("phone")} name="phone" type="tel" autoComplete="tel" />
      </Field>
      <Field id={f("message")} label={t.message} error={errors.message} className="sm:col-span-2">
        <Textarea id={f("message")} name="message" required {...errorProps(f("message"), errors.message)} />
      </Field>
      {message ? (
        <div className="sm:col-span-2">
          <FormMessage tone="error">{message}</FormMessage>
        </div>
      ) : null}
      <div className="sm:col-span-2">
        <Button type="submit" disabled={submitting}>
          {submitting ? t.sending : t.contact.submit}
        </Button>
      </div>
    </form>
  );
}
