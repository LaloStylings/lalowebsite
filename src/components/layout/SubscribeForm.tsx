"use client";

import { useId, type FormEvent } from "react";
import { FormMessage, Honeypot } from "@/components/forms/Honeypot";
import { field, useInquiry } from "@/components/forms/useInquiry";
import { Button, errorProps, Field, Input } from "@/components/ui";
import { useI18n } from "@/i18n/client";
import { pushEvent } from "@/lib/analytics";

/** Footer newsletter form, posted to /api/inquiry with type "newsletter". */
export function SubscribeForm() {
  const id = useId();
  const { status, errors, message, submit, submitting } = useInquiry();
  const { dict } = useI18n();
  const t = dict.forms;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    void submit({ type: "newsletter", email: field(data, "email"), website: field(data, "website") }).then(
      (ok) => ok && pushEvent("sign_up", { method: "newsletter" }),
    );
  }

  if (status === "success") return <FormMessage tone="success">{t.subscribe.success}</FormMessage>;

  return (
    <form onSubmit={onSubmit} noValidate className="relative flex w-full max-w-xl flex-col gap-3 sm:flex-row sm:items-start">
      <Honeypot />
      <Field id={`${id}-email`} label={t.email} hideLabel error={errors.email} className="flex-1">
        <Input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          placeholder={t.subscribe.placeholder}
          required
          {...errorProps(`${id}-email`, errors.email)}
        />
      </Field>
      <Button type="submit" disabled={submitting}>
        {submitting ? t.subscribe.submitting : t.subscribe.submit}
      </Button>
      {message ? <FormMessage tone="error">{message}</FormMessage> : null}
    </form>
  );
}
