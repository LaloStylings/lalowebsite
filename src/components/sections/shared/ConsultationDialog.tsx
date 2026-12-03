"use client";

import { useId, useState, type FormEvent } from "react";
import { Button, Dialog, EMAIL_PATTERN, errorProps, Field, Heading, Input, Select } from "@/components/ui";

const pieces = ["Engagement Ring", "Wedding Band", "Bracelets", "Necklace", "Other"];

type Errors = Partial<Record<"email" | "phone" | "piece", string>>;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const email = String(data.get("email") ?? "").trim();
  const phone = String(data.get("phone") ?? "").trim();
  if (!EMAIL_PATTERN.test(email)) errors.email = "Please enter a valid email.";
  if (phone.replace(/\D/g, "").length < 7) errors.phone = "Please enter a valid phone number.";
  if (!data.get("piece")) errors.piece = "Please choose an option.";
  return errors;
}

/** "Schedule a Consultation" button and its popup form (home S10). */
export function ConsultationDialog() {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate(new FormData(event.currentTarget));
    setErrors(found);
    if (Object.keys(found).length) return;
    // TODO: send the request (name, email, phone, piece) to the consultation inbox or CRM.
    setSent(true);
  }

  const field = (name: string) => `${id}-${name}`;

  return (
    <>
      <Button variant="on-image" onClick={() => setOpen(true)}>
        Schedule a Consultation
      </Button>
      <Dialog
        open={open}
        onClose={() => {
          setOpen(false);
          setSent(false);
        }}
        label="Schedule a Consultation"
      >
        <Heading level={2} size="h2" className="text-center">
          DESIGN YOUR OWN JEWELRY PIECE IN LOS ANGELES
        </Heading>
        <p className="mx-auto mt-6 max-w-2xl text-center">
          From engagement rings to one-of-a-kind designs, our master jewelers make your vision a reality. Tell us your
          idea, and our expert jewelers will guide you through every detail — from the first sketch to the final
          masterpiece. Whether it’s a custom engagement ring or a unique gift, we create timeless pieces that tell your
          story.
        </p>
        {sent ? (
          <p role="status" className="mt-10 text-center font-medium">
            Thank you. We will be in touch soon.
          </p>
        ) : (
          <form onSubmit={onSubmit} noValidate className="mt-10 grid gap-5 md:grid-cols-2">
            <Field id={field("name")} label="Name" hideLabel className="md:col-span-2">
              <Input id={field("name")} name="name" autoComplete="name" placeholder="Name" />
            </Field>
            <Field id={field("email")} label="Email" hideLabel error={errors.email}>
              <Input
                id={field("email")}
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Email"
                required
                {...errorProps(field("email"), errors.email)}
              />
            </Field>
            <Field id={field("phone")} label="Phone" hideLabel error={errors.phone}>
              <Input
                id={field("phone")}
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="Phone"
                required
                {...errorProps(field("phone"), errors.phone)}
              />
            </Field>
            <Field
              id={field("piece")}
              label="What piece are you interested in?"
              hideLabel
              error={errors.piece}
              className="md:col-span-2"
            >
              <Select id={field("piece")} name="piece" required defaultValue={pieces[0]} {...errorProps(field("piece"), errors.piece)}>
                {pieces.map((piece) => (
                  <option key={piece}>{piece}</option>
                ))}
              </Select>
            </Field>
            <Button type="submit" className="w-full md:col-span-2">
              Contact Us
            </Button>
          </form>
        )}
      </Dialog>
    </>
  );
}
