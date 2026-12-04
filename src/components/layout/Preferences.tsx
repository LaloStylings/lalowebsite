"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { setMarketCountry } from "@/app/actions/preferences";
import { Icon } from "@/components/ui";
import { useI18n, usePagePath } from "@/i18n/client";
import { LANG_COOKIE, PREFERENCE_MAX_AGE, locales, localizePath, type Locale } from "@/i18n/config";
import { fmt } from "@/i18n/format";
import { cx } from "@/lib/cx";

/** Saves the language preference (read by nothing that redirects: the URL decides the language). */
function saveLanguage(target: Locale) {
  document.cookie = `${LANG_COOKIE}=${target}; path=/; max-age=${PREFERENCE_MAX_AGE}; samesite=lax`;
}

/** Name of a currency in the page language, e.g. "US Dollar" or "Peso mexicano". */
function currencyName(code: string, locale: Locale) {
  try {
    const name = new Intl.DisplayNames([locale], { type: "currency" }).of(code) ?? code;
    return name.charAt(0).toLocaleUpperCase(locale) + name.slice(1);
  } catch {
    return code;
  }
}

/** Current language and currency, and the actions that change them. */
function usePreferences() {
  const { locale, dict, currencies, country } = useI18n();
  const router = useRouter();
  const path = usePagePath();
  const [pending, setPending] = useState(false);
  const current = currencies.find((c) => c.country === country) ?? currencies[0];

  const chooseLanguage = (target: Locale) => {
    saveLanguage(target);
    if (target === locale) return;
    // Keep the query string and hash of the current page.
    router.push(`${localizePath(target, path)}${window.location.search}${window.location.hash}`);
  };

  /** Saves the market's country and reloads, so every price on the page comes from that market. */
  const chooseCurrency = async (target: string) => {
    if (target === current?.country) return;
    setPending(true);
    const result = await setMarketCountry(target);
    if (result.ok) window.location.reload();
    else setPending(false);
  };

  const summary = `${locale.toUpperCase()} · ${current?.currency ?? ""}`.replace(/ · $/, "");
  const label = fmt(dict.header.preferencesCurrent, {
    language: dict.header.languages[locale],
    currency: current?.currency ?? "",
  });
  return { locale, dict, currencies, current, path, pending, chooseLanguage, chooseCurrency, summary, label };
}

/** Thin line globe, drawn like the header icons (24px grid, 1.25px stroke). */
export function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cx("size-5 shrink-0", className)}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
    </svg>
  );
}

/** Flag shapes on a 16px circle. The colors are the countries' own (part of the flag image). */
const flags: Record<string, ReactNode> = {
  US: (
    <>
      <rect width="16" height="16" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={i * 1.2308} width="16" height="1.2308" fill="#b22234" />
      ))}
      <rect width="8" height="8.6" fill="#3c3b6e" />
    </>
  ),
  MX: (
    <>
      <rect width="5.34" height="16" fill="#006847" />
      <rect x="5.33" width="5.34" height="16" fill="#fff" />
      <rect x="10.66" width="5.34" height="16" fill="#ce1126" />
      <circle cx="8" cy="8" r="1.6" fill="#8c6a3f" />
    </>
  ),
  CA: (
    <>
      <rect width="16" height="16" fill="#fff" />
      <rect width="4" height="16" fill="#d52b1e" />
      <rect x="12" width="4" height="16" fill="#d52b1e" />
      <path
        d="M8 4.5l.8 1.6 1-.4-.4 2 1.2-.8.2.9 1.1-.2-.6 1.3.5.3L8.9 10.6 9 12H7l.1-1.4-2.7-1.4.5-.3-.6-1.3 1.1.2.2-.9 1.2.8-.4-2 1 .4Z"
        fill="#d52b1e"
      />
    </>
  ),
  GB: (
    <>
      <rect width="16" height="16" fill="#012169" />
      <path d="M0 0l16 16M16 0 0 16" stroke="#fff" strokeWidth="3" />
      <path d="M0 0l16 16M16 0 0 16" stroke="#c8102e" strokeWidth="1" />
      <path d="M8 0v16M0 8h16" stroke="#fff" strokeWidth="4" />
      <path d="M8 0v16M0 8h16" stroke="#c8102e" strokeWidth="2.4" />
    </>
  ),
  EU: (
    <>
      <rect width="16" height="16" fill="#003399" />
      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i * Math.PI) / 6;
        return <circle key={i} cx={8 + 4.6 * Math.sin(angle)} cy={8 - 4.6 * Math.cos(angle)} r="0.6" fill="#ffcc00" />;
      })}
    </>
  ),
};

/** Circular 16px flag of a market (the EU flag for euros); a plain circle when there is none. */
function Flag({ country, currency }: { country: string; currency: string }) {
  const id = useId();
  const shape = flags[currency === "EUR" ? "EU" : country];
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 shrink-0">
      <clipPath id={id}>
        <circle cx="8" cy="8" r="8" />
      </clipPath>
      <g clipPath={`url(#${id})`}>{shape ?? <rect width="16" height="16" className="fill-line" />}</g>
      <circle cx="8" cy="8" r="7.75" fill="none" className="stroke-line" strokeWidth="0.5" />
    </svg>
  );
}

/** "$" for USD and MXN: the currency's narrow symbol in the page language. */
function currencySymbol(code: string, locale: Locale) {
  try {
    const parts = new Intl.NumberFormat(locale, { style: "currency", currency: code, currencyDisplay: "narrowSymbol" }).formatToParts(0);
    return parts.find((part) => part.type === "currency")?.value ?? code;
  } catch {
    return code;
  }
}

const optionClass = (current: boolean) =>
  cx(
    "flex w-full items-center gap-3 px-4 py-2.5 text-left text-small text-ink transition-colors hover:bg-cream focus-visible:bg-cream focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-taupe disabled:opacity-40",
    current && "font-medium",
  );

const groupTitle = "px-4 pb-2 text-eyebrow font-medium uppercase tracking-eyebrow text-ink-muted";

const Check = ({ on }: { on: boolean }) => <Icon name="check" className={cx("ml-auto size-4 text-brand", !on && "invisible")} />;

/** English and Español, with a check on the active one. Options carry data-option for the arrow keys. */
function LanguageOptions({ onDone }: { onDone?: () => void }) {
  const { locale, dict, path, chooseLanguage } = usePreferences();
  return (
    <ul>
      {locales.map((l) => (
        <li key={l}>
          <a
            data-option
            href={localizePath(l, path)}
            hrefLang={l}
            lang={l}
            aria-current={l === locale ? "true" : undefined}
            onClick={(event) => {
              event.preventDefault();
              onDone?.();
              chooseLanguage(l);
            }}
            className={optionClass(l === locale)}
          >
            {dict.header.languages[l]}
            <Check on={l === locale} />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** The currencies of the markets Shopify returns: flag, code and name, with a check on the active one. */
function CurrencyOptions({ onDone }: { onDone?: () => void }) {
  const { locale, currencies, current, pending, chooseCurrency } = usePreferences();
  return (
    <ul>
      {currencies.map((c) => {
        const active = c.country === current?.country;
        return (
          <li key={c.currency}>
            <button
              data-option
              type="button"
              aria-current={active ? "true" : undefined}
              disabled={pending}
              onClick={() => {
                onDone?.();
                void chooseCurrency(c.country);
              }}
              className={optionClass(active)}
            >
              <Flag country={c.country} currency={c.currency} />
              <span>
                {c.currency} · {currencyName(c.currency, locale)}
              </span>
              <Check on={active} />
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * The two groups of choices: Language and Currency (header panel and side menu). Each option
 * applies at once; `onDone` runs after a choice.
 */
export function PreferencesOptions({ onDone }: { onDone?: () => void }) {
  const { dict, currencies } = usePreferences();
  const languageId = useId();
  const currencyId = useId();
  return (
    <div className="space-y-4">
      <div role="group" aria-labelledby={languageId}>
        <p id={languageId} className={groupTitle}>
          {dict.header.language}
        </p>
        <LanguageOptions onDone={onDone} />
      </div>
      {currencies.length ? (
        <div role="group" aria-labelledby={currencyId} className="border-t border-line pt-4">
          <p id={currencyId} className={groupTitle}>
            {dict.header.currency}
          </p>
          <CurrencyOptions onDone={onDone} />
        </div>
      ) : null}
    </div>
  );
}

/** Globe + "EN · USD", the content of the selector buttons. */
export function PreferencesSummary() {
  const { summary } = usePreferences();
  return (
    <>
      <GlobeIcon />
      <span aria-hidden="true">{summary}</span>
    </>
  );
}

/** Accessible name of the selector: "Language and currency: English, USD". */
export function usePreferencesLabel() {
  return usePreferences().label;
}

/** Placement of a dropdown panel. */
type PanelPlacement = {
  /** "down" under the header; "up" at the bottom of the page (footer). */
  placement?: "down" | "up";
  /** Horizontal anchor classes of the panel, e.g. "left-0" or "left-0 lg:right-0 lg:left-auto". */
  anchor?: string;
};

/** Opening a dropdown closes any other one (they listen to this event). */
const OPEN_EVENT = "ls:dropdown-open";

const triggerBase =
  "inline-flex h-control-sm items-center gap-2 text-eyebrow font-medium uppercase tracking-eyebrow transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-taupe";

/**
 * Shared dropdown of the preference selectors. Arrow keys open it and move between options,
 * Home and End jump to the ends, Enter chooses, Escape closes and returns focus to the button;
 * Tab out of it, a click outside or opening another dropdown closes it.
 */
function Dropdown({
  label,
  trigger,
  className,
  panelClassName,
  placement = "down",
  anchor = "left-0",
  children,
}: PanelPlacement & {
  label: string;
  trigger: ReactNode;
  className?: string;
  panelClassName?: string;
  /** Options; choosing one (an element with data-option) closes the panel. */
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onOtherOpen = (event: Event) => {
      if ((event as CustomEvent<string>).detail !== panelId) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener(OPEN_EVENT, onOtherOpen);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener(OPEN_EVENT, onOtherOpen);
    };
  }, [open, panelId]);

  const show = () => {
    document.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: panelId }));
    setOpen(true);
  };

  const options = () => [...(rootRef.current?.querySelectorAll<HTMLElement>("[data-option]:not(:disabled)") ?? [])];

  const close = (returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape" && open) {
      event.stopPropagation();
      close(true);
      return;
    }
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    if (!open && (event.key === "Home" || event.key === "End")) return;
    event.preventDefault();
    if (!open) {
      show();
      requestAnimationFrame(() => (event.key === "ArrowUp" ? options().at(-1) : options()[0])?.focus());
      return;
    }
    const list = options();
    const index = list.indexOf(document.activeElement as HTMLElement);
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? list.length - 1
          : event.key === "ArrowDown"
            ? (index + 1) % list.length
            : (index - 1 + list.length) % list.length;
    list[next]?.focus();
  };

  return (
    <div
      ref={rootRef}
      className="relative"
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        // Tabbing out of the selector closes it.
        if (open && !rootRef.current?.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => (open ? setOpen(false) : show())}
        className={cx(triggerBase, className)}
      >
        {trigger}
        <Icon name="chevron-down" className={cx("size-3 transition-transform", open && "rotate-180")} />
      </button>
      <div
        id={panelId}
        hidden={!open}
        onClick={(event) => {
          if ((event.target as Element).closest("[data-option]")) close(true);
        }}
        className={cx(
          "absolute z-50 border border-line bg-white text-left text-ink normal-case tracking-normal",
          placement === "down" ? "top-full mt-2" : "bottom-full mb-2",
          anchor,
          panelClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}

type SelectorProps = PanelPlacement & {
  /** Text color classes of the button (light over the video or brand, dark over white). */
  className?: string;
};

/**
 * Header selector: globe, current selection ("EN · USD") and a thin arrow. Opens a 280px panel
 * with both groups.
 */
export function PreferencesSelector({ className, placement, anchor }: SelectorProps) {
  const { pending, label } = usePreferences();
  return (
    <Dropdown
      label={label}
      trigger={<PreferencesSummary />}
      className={cx(pending && "opacity-40", className)}
      panelClassName="w-70 py-4"
      placement={placement}
      anchor={anchor}
    >
      <PreferencesOptions />
    </Dropdown>
  );
}

/** Footer language selector: globe + "English" or "Español". */
export function LanguageSelector({ className, placement, anchor }: SelectorProps) {
  const { locale, dict } = usePreferences();
  const name = dict.header.languages[locale];
  return (
    <Dropdown
      label={fmt(dict.header.languageCurrent, { language: name })}
      trigger={
        <>
          <GlobeIcon />
          <span aria-hidden="true">{name}</span>
        </>
      }
      className={className}
      panelClassName="w-56 py-2"
      placement={placement}
      anchor={anchor}
    >
      <LanguageOptions />
    </Dropdown>
  );
}

/**
 * Footer currency selector: flag + "USD $". With a single currency from Shopify it is plain text
 * (nothing to choose).
 */
export function CurrencySelector({ className, placement, anchor }: SelectorProps) {
  const { locale, dict, currencies, current, pending } = usePreferences();
  if (!current) return null;
  const label = fmt(dict.header.currencyCurrent, { currency: current.currency });
  const content = (
    <>
      <Flag country={current.country} currency={current.currency} />
      <span aria-hidden="true">
        {current.currency} {currencySymbol(current.currency, locale)}
      </span>
    </>
  );
  if (currencies.length < 2) {
    return (
      <p className={cx(triggerBase, className)}>
        <span className="sr-only">{label}</span>
        {content}
      </p>
    );
  }
  return (
    <Dropdown
      label={label}
      trigger={content}
      className={cx(pending && "opacity-40", className)}
      panelClassName="w-70 py-2"
      placement={placement}
      anchor={anchor}
    >
      <CurrencyOptions />
    </Dropdown>
  );
}
