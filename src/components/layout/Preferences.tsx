"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { setMarketCountry } from "@/app/actions/preferences";
import { Icon } from "@/components/ui";
import { useI18n, usePagePath } from "@/i18n/client";
import { LANG_COOKIE, PREFERENCE_MAX_AGE, locales, localizePath, type Locale } from "@/i18n/config";
import { fmt } from "@/i18n/format";
import { cx } from "@/lib/cx";

type Variant = "header" | "panel";

type DropdownProps = {
  /** Accessible name of the trigger, e.g. "Language: English". */
  label: string;
  trigger: ReactNode;
  variant: Variant;
  /** Classes for the trigger (its color follows the header). */
  triggerClassName?: string;
  children: (close: () => void) => ReactNode;
};

/**
 * Small disclosure menu: the button toggles a list of links or buttons. Arrow keys move
 * between options, Escape or a click outside closes it and focus returns to the button.
 */
function Dropdown({ label, trigger, variant, triggerClassName, children }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  const options = () => [...(rootRef.current?.querySelectorAll<HTMLElement>("[data-option]") ?? [])];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape" && open) {
      event.stopPropagation();
      setOpen(false);
      buttonRef.current?.focus();
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    if (!open) {
      setOpen(true);
      requestAnimationFrame(() => options()[0]?.focus());
      return;
    }
    const list = options();
    const index = list.indexOf(document.activeElement as HTMLElement);
    const next = event.key === "ArrowDown" ? (index + 1) % list.length : (index - 1 + list.length) % list.length;
    list[next]?.focus();
  };

  return (
    <div ref={rootRef} className="relative" onKeyDown={onKeyDown}>
      <button
        ref={buttonRef}
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
        className={triggerClassName}
      >
        {trigger}
        <Icon name="chevron-down" className={cx("size-3 transition-transform", open && "rotate-180")} />
      </button>
      <ul
        id={id}
        hidden={!open}
        className={cx(
          "absolute z-50 min-w-40 border border-line bg-white py-2 text-ink",
          variant === "header" ? "top-full left-0 mt-1" : "bottom-full left-0 mb-1",
        )}
      >
        {children(() => setOpen(false))}
      </ul>
    </div>
  );
}

const optionClass = (current: boolean) =>
  cx(
    "flex w-full items-center justify-between gap-4 px-4 py-2 text-left text-small transition-colors hover:bg-cream focus-visible:bg-cream focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-taupe",
    current && "font-medium text-brand",
  );

const triggerBase =
  "inline-flex h-control-sm items-center gap-2 text-eyebrow font-medium uppercase tracking-eyebrow transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-taupe";

/** Saves the language preference (read by nothing that redirects: the URL decides the language). */
function saveLanguage(target: Locale) {
  document.cookie = `${LANG_COOKIE}=${target}; path=/; max-age=${PREFERENCE_MAX_AGE}; samesite=lax`;
}

/** EN | ES. Keeps the current page, saves the choice in a cookie (never used to redirect). */
export function LanguageSelector({ variant, className }: { variant: Variant; className?: string }) {
  const { locale, dict } = useI18n();
  const router = useRouter();
  const path = usePagePath();

  return (
    <Dropdown
      variant={variant}
      label={fmt(dict.header.languageCurrent, { language: dict.header.languages[locale] })}
      triggerClassName={cx(triggerBase, className)}
      trigger={
        <span aria-hidden="true">
          {locales.map((l, i) => (
            <span key={l}>
              {i > 0 ? " | " : null}
              <span className={cx(l === locale && "underline decoration-1 underline-offset-4")}>{l.toUpperCase()}</span>
            </span>
          ))}
        </span>
      }
    >
      {(close) =>
        locales.map((l) => (
          <li key={l}>
            <a
              data-option
              href={localizePath(l, path)}
              hrefLang={l}
              lang={l}
              aria-current={l === locale ? "true" : undefined}
              onClick={(event) => {
                saveLanguage(l);
                close();
                if (l === locale) {
                  event.preventDefault();
                  return;
                }
                // Keep the query string and hash of the current page.
                event.preventDefault();
                router.push(`${localizePath(l, path)}${window.location.search}${window.location.hash}`);
              }}
              className={optionClass(l === locale)}
            >
              {dict.header.languages[l]}
              <span className="text-eyebrow uppercase tracking-eyebrow text-ink-muted">{l}</span>
            </a>
          </li>
        ))
      }
    </Dropdown>
  );
}

/**
 * Currencies of the markets active in Shopify (localization query). Choosing one saves the
 * market's country and reloads, so every price on the page comes from that market.
 */
export function CurrencySelector({ variant, className }: { variant: Variant; className?: string }) {
  const { dict, currencies, country } = useI18n();
  const [pending, setPending] = useState(false);
  const current = currencies.find((c) => c.country === country) ?? currencies[0];

  const choose = async (target: string) => {
    if (target === current?.country) return;
    setPending(true);
    const result = await setMarketCountry(target);
    if (result.ok) window.location.reload();
    else setPending(false);
  };

  if (!current) return null;

  return (
    <Dropdown
      variant={variant}
      label={fmt(dict.header.currencyCurrent, { currency: current.currency })}
      triggerClassName={cx(triggerBase, pending && "opacity-40", className)}
      trigger={<span aria-hidden="true">{current.currency}</span>}
    >
      {(close) =>
        currencies.map((c) => (
          <li key={c.currency}>
            <button
              data-option
              type="button"
              aria-current={c.country === current.country ? "true" : undefined}
              disabled={pending}
              onClick={() => {
                close();
                void choose(c.country);
              }}
              className={optionClass(c.country === current.country)}
            >
              {c.currency}
            </button>
          </li>
        ))
      }
    </Dropdown>
  );
}
