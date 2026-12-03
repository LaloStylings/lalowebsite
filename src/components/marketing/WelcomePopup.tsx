"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { FormMessage, Honeypot } from "@/components/forms/Honeypot";
import { field, useInquiry } from "@/components/forms/useInquiry";
import { Button, Dialog, Eyebrow, errorProps, Field, Heading, Input } from "@/components/ui";
import { useI18n, usePagePath } from "@/i18n/client";
import { pushEvent } from "@/lib/analytics";
import { collectionHandles, collectionHref, WELCOME_CODE } from "@/lib/site";

/** localStorage: "subscribed", or the time it was closed (it stays hidden for 14 days). */
const STATE_KEY = "ls-welcome";
/** localStorage: pages of the site seen in this browser. */
const PAGES_KEY = "ls-pages-viewed";
const SNOOZE_MS = 14 * 24 * 60 * 60 * 1000;
const DELAY_MS = 10_000;
const SCROLL_RATIO = 0.4;
/** Pages the visitor must have seen before the current one (0: it can show on the first page). */
const MIN_PAGES_BEFORE = 0;
/** Pages where the offer would get in the way (checkout path, search, legal texts). */
const EXCLUDED = ["/cart", "/search", "/custom-jewelry", "/thankyoupage", "/m", "/styleguide", "/legals"];

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Private mode or storage disabled: the pop-up simply may show again.
  }
}

/** False if the visitor subscribed, or closed the pop-up less than 14 days ago. */
function allowedByHistory(): boolean {
  const state = read(STATE_KEY);
  if (state === "subscribed") return false;
  const closedAt = Number(state);
  return !(Number.isFinite(closedAt) && closedAt > 0 && Date.now() - closedAt < SNOOZE_MS);
}

const excluded = (path: string) => EXCLUDED.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));

/**
 * Welcome offer (10% off with the newsletter). Never on page load: it opens after 10 seconds or
 * 40% of scroll (whichever comes first), or on desktop when the cursor leaves through the top of
 * the window, once the visitor has already seen another page of the site. Closing hides it for
 * 14 days; subscribing hides it for good. Posts to /api/inquiry (type "welcome-offer").
 */
export function WelcomePopup() {
  const { dict, locale, localize } = useI18n();
  const t = dict.welcome;
  const path = usePagePath();
  const id = useId();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const shown = useRef(false);
  const { status, errors, message, submit, submitting } = useInquiry();
  const done = status === "success";

  // Count the pages seen (one per path change).
  const [pagesBefore, setPagesBefore] = useState<number | null>(null);
  useEffect(() => {
    const seen = Number(read(PAGES_KEY)) || 0;
    write(PAGES_KEY, String(seen + 1));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the count lives in localStorage, read after hydration
    setPagesBefore(seen);
  }, [path]);

  // Triggers: 10 s, 40% scroll or exit intent (desktop), whichever comes first.
  useEffect(() => {
    if (pagesBefore === null || shown.current) return;
    if (pagesBefore < MIN_PAGES_BEFORE || excluded(path) || !allowedByHistory()) return;

    let retry: number | undefined;
    const show = () => {
      if (shown.current) return;
      // Never on top of another dialog (cart, search, menu): try again shortly.
      if (document.querySelector("dialog[open]")) {
        window.clearTimeout(retry);
        retry = window.setTimeout(show, 2000);
        return;
      }
      shown.current = true;
      setOpen(true);
      pushEvent("welcome_popup_view");
      cleanup();
    };

    const timer = window.setTimeout(show, DELAY_MS);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= SCROLL_RATIO) show();
    };
    const desktop = window.matchMedia("(min-width: 48rem) and (pointer: fine)");
    const onLeave = (event: MouseEvent) => {
      if (desktop.matches && !event.relatedTarget && event.clientY <= 0) show();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseout", onLeave);

    function cleanup() {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseout", onLeave);
    }
    return () => {
      cleanup();
      window.clearTimeout(retry);
    };
  }, [pagesBefore, path]);

  // Focus the email field when the pop-up opens (the browser would focus the close button first).
  useEffect(() => {
    if (!open || done) return;
    const frame = requestAnimationFrame(() => document.getElementById(`${id}-email`)?.focus());
    return () => cancelAnimationFrame(frame);
  }, [open, done, id]);

  const close = () => {
    // The native dialog reports its own close too (after setOpen(false)): count each close once.
    if (!open) return;
    setOpen(false);
    if (done) return;
    write(STATE_KEY, String(Date.now()));
    pushEvent("welcome_popup_close");
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const ok = await submit({ type: "welcome-offer", email: field(data, "email"), website: field(data, "website"), locale });
    if (ok) {
      write(STATE_KEY, "subscribed");
      pushEvent("generate_lead", { method: "welcome_popup" });
    }
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(WELCOME_CODE);
    } catch {
      // Older browsers: select the code so it can be copied by hand.
      const range = document.createRange();
      const node = document.getElementById(`${id}-code`);
      if (node) {
        range.selectNodeContents(node);
        window.getSelection()?.removeAllRanges();
        window.getSelection()?.addRange(range);
      }
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  }

  return (
    <Dialog open={open} onClose={close} label={t.dialogLabel} size="sheet">
      {/* Fine brand frame, 12px inside the edge */}
      <div className="m-3 border border-brand px-6 pt-14 pb-10 text-center md:px-14 md:pt-16 md:pb-12">
        <div aria-live="polite">
          {done ? (
            <div>
              <Heading level={2} size="h2" id={`${id}-title`}>
                {t.successTitle}
              </Heading>
              <p className="mt-8 text-eyebrow font-medium uppercase tracking-eyebrow text-ink-muted">{t.codeLabel}</p>
              <div className="mx-auto mt-3 flex max-w-xs flex-col border border-brand">
                <p id={`${id}-code`} className="px-6 py-4 font-display text-h2 tracking-heading text-brand">
                  {WELCOME_CODE}
                </p>
                <Button variant="secondary" onClick={copyCode} className="w-full border-x-0 border-b-0">
                  {copied ? t.copied : t.copy}
                </Button>
              </div>
              <p role="status" className="sr-only">
                {copied ? t.copied : ""}
              </p>
              <p className="mt-6 text-ink-muted">{t.sent}</p>
              <Button href={localize(collectionHref(collectionHandles.newArrivals))} onClick={() => setOpen(false)} className="mt-8 w-full">
                {t.startShopping}
              </Button>
            </div>
          ) : null}
        </div>

        {!done ? (
          <div>
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <Heading level={2} size="h2" className="mt-4">
              {t.title}
            </Heading>
            <p className="mx-auto mt-5 max-w-md">{t.text}</p>
            <form onSubmit={onSubmit} noValidate className="relative mt-8 space-y-3 text-left">
              <Honeypot />
              <Field id={`${id}-email`} label={t.emailLabel} hideLabel error={errors.email}>
                <Input
                  id={`${id}-email`}
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder={t.placeholder}
                  required
                  {...errorProps(`${id}-email`, errors.email)}
                />
              </Field>
              <Button type="submit" disabled={submitting} className="w-full">
                {submitting ? t.submitting : t.submit}
              </Button>
              {message ? <FormMessage tone="error">{message}</FormMessage> : null}
            </form>
            <p className="mt-5 text-small text-ink-muted">{t.legal}</p>
            <Button variant="link" onClick={close} className="mt-4">
              {t.noThanks}
            </Button>
          </div>
        ) : null}
      </div>
    </Dialog>
  );
}
