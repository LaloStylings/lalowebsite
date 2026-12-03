"use client";

import { useId, useState, type FormEvent } from "react";
import { FormMessage, Honeypot } from "@/components/forms/Honeypot";
import { field, useInquiry } from "@/components/forms/useInquiry";
import { Button, Dialog, errorProps, Field, Heading, Input, Select } from "@/components/ui";
import type { ButtonVariant } from "@/components/ui";

const pieces = ["Engagement Ring", "Wedding Band", "Bracelets", "Necklace", "Other"];

/** "Schedule a Consultation" button and its popup form, posted to /api/inquiry (type "consultation"). */
export function ConsultationDialog({ variant = "on-image" }: { variant?: ButtonVariant }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const { status, errors, message, submit, reset, submitting } = useInquiry();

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
    });
  }

  const f = (name: string) => `${id}-${name}`;

  return (
    <>
      <Button variant={variant} onClick={() => setOpen(true)}>
        Schedule a Consultation
      </Button>
      <Dialog
        open={open}
        onClose={() => {
          setOpen(false);
          if (status === "success") reset();
        }}
        label="Schedule a Consultation"
      >
        <Heading level={2} size="h2" className="text-center">
          DESIGN YOUR OWN JEWELRY PIECE IN LOS ANGELES
        </Heading>
        <p className="mx-auto mt-6 max-w-2xl text-center">
          From engagement rings to one-of-a-kind designs, our master jewelers make your vision a reality. Tell us your
          idea, and our expert jewelers will guide you through every detail, from the first sketch to the final
          masterpiece. Whether it’s a custom engagement ring or a unique gift, we create timeless pieces that tell your
          story.
        </p>
        {status === "success" ? (
          <div className="mt-10 text-center">
            <FormMessage tone="success">Thank you. One of our jewelers will contact you within 24 hours.</FormMessage>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="relative mt-10 grid gap-5 md:grid-cols-2">
            <Honeypot />
            <Field id={f("name")} label="Name" className="md:col-span-2">
              <Input id={f("name")} name="name" autoComplete="name" />
            </Field>
            <Field id={f("email")} label="Email" error={errors.email}>
              <Input id={f("email")} name="email" type="email" autoComplete="email" required {...errorProps(f("email"), errors.email)} />
            </Field>
            <Field id={f("phone")} label="Phone" error={errors.phone}>
              <Input id={f("phone")} name="phone" type="tel" autoComplete="tel" required {...errorProps(f("phone"), errors.phone)} />
            </Field>
            <Field id={f("piece")} label="What piece are you interested in?" error={errors.piece} className="md:col-span-2">
              <Select id={f("piece")} name="piece" required defaultValue={pieces[0]} {...errorProps(f("piece"), errors.piece)}>
                {pieces.map((piece) => (
                  <option key={piece}>{piece}</option>
                ))}
              </Select>
            </Field>
            {message ? (
              <div className="md:col-span-2">
                <FormMessage tone="error">{message}</FormMessage>
              </div>
            ) : null}
            <Button type="submit" disabled={submitting} className="w-full md:col-span-2">
              {submitting ? "Sending…" : "Contact Us"}
            </Button>
          </form>
        )}
      </Dialog>
    </>
  );
}
