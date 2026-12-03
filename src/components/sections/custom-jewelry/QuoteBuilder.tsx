"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { FormMessage } from "@/components/forms/Honeypot";
import { useInquiry } from "@/components/forms/useInquiry";
import { Button, Dialog, errorProps, Field, Heading, Input, Textarea } from "@/components/ui";
import { Logo } from "@/components/layout/Logo";
import { cx } from "@/lib/cx";

const occasions = [
  { value: "Engagement", hint: "Proposal ring" },
  { value: "Wedding", hint: "Bands and rings" },
  { value: "Anniversary", hint: "A love milestone" },
  { value: "Birthday", hint: "A meaningful gift" },
  { value: "Quinceañera", hint: "Her big moment" },
  { value: "Graduation", hint: "A lasting achievement" },
  { value: "Just for me", hint: "Personal collection" },
  { value: "Corporate gifts", hint: "Your logo" },
  { value: "Other", hint: "Tell us more" },
];

const pieces = ["Ring", "Engagement ring", "Wedding band", "Bracelet", "Necklace or pendant", "Earrings", "Not sure yet"];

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
    <Dialog open={open} onClose={close} label="Start My Design" size="fullscreen">
      <div className="mx-auto flex min-h-dvh max-w-3xl flex-col px-gutter pt-6 pb-16">
        <Logo className="w-16" />
        {done ? (
          <div className="my-auto py-16 text-center" role="status">
            <Heading level={2} size="h2">
              Your Project Is On Its Way
            </Heading>
            <p className="mx-auto mt-6 max-w-xl">
              Thank you. One of our master jewelers is already reading through your idea. You’ll hear back from us within
              24 hours with first thoughts on your piece, and answers to anything you’re still wondering about. No
              obligation, no pressure. Just the beginning of something made only for you.
            </p>
            <p className="mt-4 text-small text-ink-muted">Keep an eye on your inbox, and check your spam folder just in case.</p>
            <Button onClick={close} className="mt-10">
              Close
            </Button>
          </div>
        ) : (
          <div className="mt-10">
            <div aria-hidden="true" className="h-px w-full bg-line">
              <div className={cx("h-px bg-brand transition-all", progressWidth[step])} />
            </div>
            <p className="mt-3 text-small text-ink-muted">
              Step {step + 1} of {TOTAL}
            </p>

            {step === 0 ? (
              <fieldset className="mt-8">
                <legend>
                  <Heading level={2} size="h2" className="block">
                    What brings you here?
                  </Heading>
                  <span className="mt-3 block text-ink-muted">Tell us what inspired your piece.</span>
                </legend>
                <ul className="mt-8 grid gap-3 sm:grid-cols-3">
                  {occasions.map((o) => (
                    <li key={o.value}>
                      <button
                        type="button"
                        aria-pressed={answers.occasion === o.value}
                        onClick={() => {
                          setAnswers((a) => ({ ...a, occasion: o.value }));
                          setStep(1);
                        }}
                        className={cardClass(answers.occasion === o.value)}
                      >
                        <span className="font-medium">{o.value}</span>
                        <span className="text-small text-ink-muted">{o.hint}</span>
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
                    What are you looking for?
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
                        <span className="font-medium">{piece}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </fieldset>
            ) : null}

            {step === 2 ? (
              <div className="mt-8">
                <Heading level={2} size="h2">
                  <label htmlFor={f("vision")}>Tell us about your vision</label>
                </Heading>
                <Textarea
                  id={f("vision")}
                  value={answers.vision}
                  onChange={(event) => setAnswers((a) => ({ ...a, vision: event.target.value }))}
                  placeholder="Describe your idea: the occasion, the style, any details that inspire you..."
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
                  Where can we reach you?
                </Heading>
                <p className="mt-3 text-ink-muted">
                  One of our master jewelers will get back to you within 24 hours. Free consultation, no obligation.
                </p>
                <div className="mt-8 grid gap-5">
                  <Field id={f("name")} label="Name *" error={errors.name}>
                    <Input
                      id={f("name")}
                      autoComplete="name"
                      value={answers.name}
                      onChange={(event) => setAnswers((a) => ({ ...a, name: event.target.value }))}
                      required
                      {...errorProps(f("name"), errors.name)}
                    />
                  </Field>
                  <Field id={f("email")} label="Email *" error={errors.email}>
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
                  <Field id={f("phone")} label="Phone">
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
                  ← Back
                </Button>
              ) : null}
              {step === 2 ? <Button onClick={() => setStep(3)}>Continue →</Button> : null}
              {step === 3 ? (
                <Button type="submit" form={f("contact")} disabled={submitting}>
                  {submitting ? "Sending…" : "Send My Project"}
                </Button>
              ) : null}
            </div>
          </div>
        )}
      </div>
    </Dialog>
  );
}
