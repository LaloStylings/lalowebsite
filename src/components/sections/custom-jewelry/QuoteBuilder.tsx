"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { FormMessage } from "@/components/forms/Honeypot";
import { useInquiry } from "@/components/forms/useInquiry";
import { Button, Dialog, errorProps, Field, Heading, Input, Textarea } from "@/components/ui";
import { useI18n } from "@/i18n/client";
import { fmt } from "@/i18n/format";
import { Logo } from "@/components/layout/Logo";
import { cx } from "@/lib/cx";

/** Values sent to the CRM, always in English (exact strings); labels and hints come from the dictionary. */
const occasions = [
  "Engagement",
  "Wedding",
  "Anniversary",
  "Birthday",
  "Quinceañera",
  "Graduation",
  "Just for me",
  "Corporate gifts",
  "Other",
] as const;

const pieces = ["Ring", "Engagement ring", "Wedding band", "Bracelet", "Necklace or pendant", "Earrings", "Not sure yet"] as const;

const TOTAL = 4;
const OPEN_HASHES = ["#start", "#consultation"];
const progressWidth = ["w-1/4", "w-1/2", "w-3/4", "w-full"];

type Answers = { occasion?: string; lookingFor?: string; vision: string; name: string; email: string; phone: string };

const cardClass = (selected: boolean) =>
  cx(
    "flex h-full w-full flex-col items-start gap-1 border bg-white p-5 text-left transition-colors",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe",
    selected ? "border-brand" : "border-line hover:border-brand",
  );

/**
 * "Start My Design" quote builder: a full-screen, 4-step dialog.
 * Opens from any link to #start or #consultation on the page, and when the page loads
 * (or the hash changes) to one of them. Posts to /api/inquiry with type "custom-design".
 */
export function QuoteBuilder() {
  const { dict } = useI18n();
  const t = dict.quote;
  const id = useId();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({ vision: "", name: "", email: "", phone: "" });
  const [website, setWebsite] = useState("");
  const { status, errors, message, submit: send, reset, submitting } = useInquiry();
  const done = status === "success";

  useEffect(() => {
    const openBuilder = () => setOpen(true);
    const fromHash = () => {
      if (OPEN_HASHES.includes(window.location.hash)) openBuilder();
    };
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.('a[href="#start"], a[href="#consultation"]');
      if (!link) return;
      event.preventDefault();
      openBuilder();
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", fromHash);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const close = () => {
    setOpen(false);
    if (OPEN_HASHES.includes(window.location.hash)) history.replaceState(null, "", window.location.pathname);
    if (done) {
      reset();
      setStep(0);
      setAnswers({ vision: "", name: "", email: "", phone: "" });
    }
  };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const ok = await send({ type: "custom-design", ...answers, website });
    if (ok) {
      // Same analytics event as the current landing (Google Tag Manager).
      const w = window as Window & { dataLayer?: Record<string, unknown>[] };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({ event: "quote_submitted", occasion: answers.occasion, looking_for: answers.lookingFor });
    }
  }

  const f = (name: string) => `${id}-${name}`;

  return (
    <Dialog open={open} onClose={close} label={t.dialogLabel} size="fullscreen">
      <div className="mx-auto flex min-h-dvh max-w-3xl flex-col px-gutter pt-6 pb-16">
        <Logo className="w-36" />
        {done ? (
          <div className="my-auto py-16 text-center" role="status">
            <Heading level={2} size="h2">
              {t.doneTitle}
            </Heading>
            <p className="mx-auto mt-6 max-w-xl">
              {t.doneText}
            </p>
            <p className="mt-4 text-small text-ink-muted">{t.doneNote}</p>
            <Button onClick={close} className="mt-10">
              {dict.common.close}
            </Button>
          </div>
        ) : (
          <div className="mt-10">
            <div aria-hidden="true" className="h-px w-full bg-line">
              <div className={cx("h-px bg-brand transition-all", progressWidth[step])} />
            </div>
            <p className="mt-3 text-small text-ink-muted">
              {fmt(t.step, { n: step + 1, total: TOTAL })}
            </p>

            {step === 0 ? (
              <fieldset className="mt-8">
                <legend>
                  <Heading level={2} size="h2" className="block">
                    {t.occasionTitle}
                  </Heading>
                  <span className="mt-3 block text-ink-muted">{t.occasionText}</span>
                </legend>
                <ul className="mt-8 grid gap-3 sm:grid-cols-3">
                  {occasions.map((value) => (
                    <li key={value}>
                      <button
                        type="button"
                        aria-pressed={answers.occasion === value}
                        onClick={() => {
                          setAnswers((a) => ({ ...a, occasion: value }));
                          setStep(1);
                        }}
                        className={cardClass(answers.occasion === value)}
                      >
                        <span className="font-medium">{t.occasions[value].label}</span>
                        <span className="text-small text-ink-muted">{t.occasions[value].hint}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </fieldset>
            ) : null}

            {step === 1 ? (
              <fieldset className="mt-8">
                <legend>
                  <Heading level={2} size="h2">
                    {t.pieceTitle}
                  </Heading>
                </legend>
                <ul className="mt-8 grid gap-3 sm:grid-cols-3">
                  {pieces.map((piece) => (
                    <li key={piece}>
                      <button
                        type="button"
                        aria-pressed={answers.lookingFor === piece}
                        onClick={() => {
                          setAnswers((a) => ({ ...a, lookingFor: piece }));
                          setStep(2);
                        }}
                        className={cardClass(answers.lookingFor === piece)}
                      >
                        <span className="font-medium">{t.pieces[piece]}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </fieldset>
            ) : null}

            {step === 2 ? (
              <div className="mt-8">
                <Heading level={2} size="h2">
                  <label htmlFor={f("vision")}>{t.visionTitle}</label>
                </Heading>
                <Textarea
                  id={f("vision")}
                  value={answers.vision}
                  onChange={(event) => setAnswers((a) => ({ ...a, vision: event.target.value }))}
                  placeholder={t.visionPlaceholder}
                  className="mt-8"
                />
              </div>
            ) : null}

            {step === 3 ? (
              <form id={f("contact")} onSubmit={submit} noValidate className="relative mt-8">
                <div aria-hidden="true" className="sr-only">
                  <label>
                    Website
                    <input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
                  </label>
                </div>
                <Heading level={2} size="h2">
                  {t.contactTitle}
                </Heading>
                <p className="mt-3 text-ink-muted">
                  {t.contactText}
                </p>
                <div className="mt-8 grid gap-5">
                  <Field id={f("name")} label={dict.forms.nameRequired} error={errors.name}>
                    <Input
                      id={f("name")}
                      autoComplete="name"
                      value={answers.name}
                      onChange={(event) => setAnswers((a) => ({ ...a, name: event.target.value }))}
                      required
                      {...errorProps(f("name"), errors.name)}
                    />
                  </Field>
                  <Field id={f("email")} label={dict.forms.emailRequired} error={errors.email}>
                    <Input
                      id={f("email")}
                      type="email"
                      autoComplete="email"
                      value={answers.email}
                      onChange={(event) => setAnswers((a) => ({ ...a, email: event.target.value }))}
                      required
                      {...errorProps(f("email"), errors.email)}
                    />
                  </Field>
                  <Field id={f("phone")} label={dict.forms.phone}>
                    <Input
                      id={f("phone")}
                      type="tel"
                      autoComplete="tel"
                      value={answers.phone}
                      onChange={(event) => setAnswers((a) => ({ ...a, phone: event.target.value }))}
                    />
                  </Field>
                </div>
                {message ? (
                  <div className="mt-5">
                    <FormMessage tone="error">{message}</FormMessage>
                  </div>
                ) : null}
              </form>
            ) : null}

            <div className="mt-10 flex flex-wrap gap-4">
              {step > 0 ? (
                <Button variant="secondary" onClick={() => setStep((s) => s - 1)}>
                  {t.back}
                </Button>
              ) : null}
              {step === 2 ? <Button onClick={() => setStep(3)}>{t.continue}</Button> : null}
              {step === 3 ? (
                <Button type="submit" form={f("contact")} disabled={submitting}>
                  {submitting ? dict.forms.sending : t.submit}
                </Button>
              ) : null}
            </div>
          </div>
        )}
      </div>
    </Dialog>
  );
}
