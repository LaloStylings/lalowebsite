"use client";

import { useId, useState, type FormEvent } from "react";
import { FormMessage, Honeypot } from "@/components/forms/Honeypot";
import { field, useInquiry } from "@/components/forms/useInquiry";
import { Button, Dialog, errorProps, Field, Heading, Input, Select } from "@/components/ui";
import type { ButtonVariant } from "@/components/ui";
import { useI18n } from "@/i18n/client";
import { pushEvent } from "@/lib/analytics";

/** Values sent to the CRM (always in English); labels come from the dictionary. */
const pieces = ["Engagement Ring", "Wedding Band", "Bracelets", "Necklace", "Other"] as const;

/** "Schedule a Consultation" button and its popup form, posted to /api/inquiry (type "consultation"). */
export function ConsultationDialog({ variant = "on-image" }: { variant?: ButtonVariant }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const { status, errors, message, submit, reset, submitting } = useInquiry();
  const { dict } = useI18n();
  const t = dict.forms;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    void submit({
      type: "consultation",
      name: field(data, "name"),
      email: field(data, "email"),
      phone: field(data, "phone"),
      piece: field(data, "piece"),
      website: field(data, "website"),
    }).then((ok) => ok && pushEvent("generate_lead", { form_type: "consultation" }));
  }

  const f = (name: string) => `${id}-${name}`;

  return (
    <>
      <Button variant={variant} onClick={() => setOpen(true)}>
        {t.consultation.open}
      </Button>
      <Dialog
        open={open}
        onClose={() => {
          setOpen(false);
          if (status === "success") reset();
        }}
        label={t.consultation.open}
      >
        <Heading level={2} size="h2" className="text-center">
          {t.consultation.title}
        </Heading>
        <p className="mx-auto mt-6 max-w-2xl text-center">
          {t.consultation.text}
        </p>
        {status === "success" ? (
          <div className="mt-10 text-center">
            <FormMessage tone="success">{t.consultation.success}</FormMessage>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="relative mt-10 grid gap-5 md:grid-cols-2">
            <Honeypot />
            <Field id={f("name")} label={t.name} className="md:col-span-2">
              <Input id={f("name")} name="name" autoComplete="name" />
            </Field>
            <Field id={f("email")} label={t.email} error={errors.email}>
              <Input id={f("email")} name="email" type="email" autoComplete="email" required {...errorProps(f("email"), errors.email)} />
            </Field>
            <Field id={f("phone")} label={t.phone} error={errors.phone}>
              <Input id={f("phone")} name="phone" type="tel" autoComplete="tel" required {...errorProps(f("phone"), errors.phone)} />
            </Field>
            <Field id={f("piece")} label={t.consultation.piece} error={errors.piece} className="md:col-span-2">
              <Select id={f("piece")} name="piece" required defaultValue={pieces[0]} {...errorProps(f("piece"), errors.piece)}>
                {pieces.map((piece) => (
                  <option key={piece} value={piece}>
                    {t.consultation.pieces[piece]}
                  </option>
                ))}
              </Select>
            </Field>
            {message ? (
              <div className="md:col-span-2">
                <FormMessage tone="error">{message}</FormMessage>
              </div>
            ) : null}
            <Button type="submit" disabled={submitting} className="w-full md:col-span-2">
              {submitting ? t.sending : t.consultation.submit}
            </Button>
          </form>
        )}
      </Dialog>
    </>
  );
}
