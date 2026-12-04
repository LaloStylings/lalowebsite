"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ProductCard } from "@/components/shop/ProductCard";
import { Button, Icon } from "@/components/ui";
import { Link, useI18n } from "@/i18n/client";
import { fmt } from "@/i18n/format";
import { cx } from "@/lib/cx";
import type { ProductSummary } from "@/lib/shopify/types";
import { consultationHref, contact } from "@/lib/site";
import { useWishlist } from "@/lib/wishlist";
import { PreferencesOptions, PreferencesSummary, usePreferencesLabel } from "./Preferences";

type MenuImage = { url: string; altText: string | null } | null;

export type MenuCollection = {
  handle: string;
  /** Collection name, as the rest of the site shows it (see collectionName). */
  label: string;
  href: string;
  /** Large image of the subpanel (collection image or its newest piece). */
  image: MenuImage;
  /** Small thumbnail shown on hover. */
  thumb: MenuImage;
  /** Newest pieces, shown as compact product cards. */
  products: ProductSummary[];
};

/** A link of the main navigation (the header's desktop row), in the same order at the top of the menu. */
export type MenuLink = { href: string; label: string; sparkle?: boolean };

type Sub = { kind: "collection"; handle: string } | { kind: "studio" } | { kind: "preferences" };

const DURATION_MS = 300;
const subscribeNoop = () => () => {};

const itemClass =
  "group flex w-full items-center justify-between gap-4 py-3.5 text-left text-menu font-medium uppercase tracking-button text-ink transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe";
const smallClass =
  "flex w-full items-center justify-between gap-4 py-2 text-left text-small uppercase tracking-button text-ink-muted transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe";
const barButton =
  "inline-flex h-control items-center gap-3 text-button font-medium uppercase tracking-button text-ink transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe";

function Separator() {
  return <hr aria-hidden="true" className="my-8 border-line" />;
}

/**
 * Side menu (Van Cleef & Arpels style): a panel from the left (440px on desktop, full width on
 * mobile) over a dark overlay. Pieces open a second panel that slides over the first one.
 * Native <dialog>: focus trap; Escape goes back from a subpanel, then closes. The page does not
 * scroll while it is open, and focus returns to the MENU button when it closes.
 */
export function SideMenu({
  collections,
  links,
  onClientCare,
  triggerClassName,
}: {
  collections: MenuCollection[];
  links: MenuLink[];
  /** Opens the client care panel (after the menu has closed). */
  onClientCare: () => void;
  triggerClassName: string;
}) {
  const { dict } = useI18n();
  const t = dict.menu;
  const wishlistCount = useWishlist().length;
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  const [visible, setVisible] = useState(false);
  const [sub, setSub] = useState<Sub | null>(null);
  const preferencesLabel = usePreferencesLabel();
  // Keeps the subpanel content while it slides out.
  const [lastSub, setLastSub] = useState<Sub | null>(null);

  const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const open = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    window.clearTimeout(closeTimer.current);
    if (!dialog.open) dialog.showModal();
    document.documentElement.classList.add("overflow-hidden");
    requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)));
  };

  const close = (after?: () => void) => {
    const dialog = dialogRef.current;
    if (!dialog?.open) return;
    setVisible(false);
    closeTimer.current = window.setTimeout(
      () => {
        dialog.close();
        setSub(null);
        document.documentElement.classList.remove("overflow-hidden");
        triggerRef.current?.focus();
        after?.();
      },
      reducedMotion() ? 0 : DURATION_MS,
    );
  };

  const openSub = (next: Sub, opener: HTMLButtonElement) => {
    openerRef.current = opener;
    setLastSub(next);
    setSub(next);
    window.setTimeout(() => backRef.current?.focus(), reducedMotion() ? 0 : 50);
  };

  const back = () => {
    setSub(null);
    const opener = openerRef.current;
    window.setTimeout(() => opener?.focus(), reducedMotion() ? 0 : 50);
  };

  // Never leave the page locked if the menu unmounts while open.
  useEffect(() => () => document.documentElement.classList.remove("overflow-hidden"), []);

  const shown = sub ?? lastSub;
  const collection = shown?.kind === "collection" ? collections.find((c) => c.handle === shown.handle) : undefined;

  const navLink = (href: string, label: ReactNode, className = itemClass) => (
    <Link href={href} onClick={() => close()} className={className}>
      {label}
    </Link>
  );

  const panel = (
    <dialog
      ref={dialogRef}
      aria-label={t.label}
      onCancel={(event) => {
        event.preventDefault();
        if (sub) back();
        else close();
      }}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-transparent"
    >
      {/* Overlay */}
      <div
        aria-hidden="true"
        onClick={() => close()}
        className={cx(
          "fixed inset-0 bg-ink/60 transition-opacity duration-300 motion-reduce:transition-none",
          visible ? "opacity-100" : "opacity-0",
        )}
      />

      <div
        className={cx(
          "relative flex h-full w-full flex-col overflow-hidden bg-white text-ink transition-transform duration-300 ease-out motion-reduce:transition-none md:max-w-110",
          visible ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Main panel */}
        <div inert={sub !== null} className="flex h-full flex-col">
          <div className="flex h-20 shrink-0 items-center px-8">
            <button type="button" onClick={() => close()} className={barButton}>
              <Icon name="close" className="size-5" />
              {t.close}
            </button>
          </div>

          <nav aria-label={dict.nav.main} className="flex-1 overflow-y-auto px-8 pb-10">
            <ul>
              {links.map((link) => (
                <li key={link.href}>
                  {navLink(
                    link.href,
                    <span className="inline-flex items-center gap-2">
                      {link.sparkle ? (
                        <Icon name="sparkle" fill="currentColor" strokeWidth={0} className="size-2.5! text-taupe motion-safe:animate-glow" />
                      ) : null}
                      {link.label}
                    </span>,
                  )}
                </li>
              ))}
            </ul>
            <Separator />

            {collections.length ? (
              <>
                <ul aria-label={t.pieces}>
                  {collections.map((c) => (
                    <li key={c.handle}>
                      <button
                        type="button"
                        aria-label={fmt(t.openCollection, { collection: c.label })}
                        onClick={(event) => openSub({ kind: "collection", handle: c.handle }, event.currentTarget)}
                        className={itemClass}
                      >
                        <span>{c.label}</span>
                        <span className="flex items-center gap-4">
                          {c.thumb ? (
                            <span className="relative -my-2.5 size-10 overflow-hidden opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                              <Image src={c.thumb.url} alt="" fill sizes="40px" className="object-cover" />
                            </span>
                          ) : null}
                          <Icon name="chevron-right" className="size-4" />
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
                <Separator />
              </>
            ) : null}

            <ul>
              <li>{navLink("/custom-jewelry", t.bespoke)}</li>
              <li>{navLink("/about", t.atelier)}</li>
              <li>{navLink(consultationHref, dict.common.bookConsultation)}</li>
            </ul>

            <Separator />

            <ul>
              <li>{navLink("/contact", t.contactUs, smallClass)}</li>
              <li>
                <button type="button" onClick={(event) => openSub({ kind: "studio" }, event.currentTarget)} className={smallClass}>
                  {t.visitStudio}
                  <Icon name="chevron-right" className="size-4" />
                </button>
              </li>
              <li>
                {navLink(
                  "/wishlist",
                  <>
                    {t.wishlist}
                    {wishlistCount ? <span className="text-ink">({wishlistCount})</span> : null}
                  </>,
                  smallClass,
                )}
              </li>
            </ul>

            {/* Language and currency (in the header from lg up) */}
            <div className="mt-8 border-t border-line pt-6 lg:hidden">
              <button
                type="button"
                aria-label={preferencesLabel}
                onClick={(event) => openSub({ kind: "preferences" }, event.currentTarget)}
                className={smallClass}
              >
                <span className="flex items-center gap-2 text-ink">
                  <PreferencesSummary />
                </span>
                <Icon name="chevron-right" className="size-4" />
              </button>
            </div>

            {/* Client care: closes the menu and opens the client care panel */}
            <div className="mt-8 border-t border-line pt-6">
              <button type="button" aria-haspopup="dialog" onClick={() => close(onClientCare)} className={smallClass}>
                <span className="flex items-center gap-2 text-ink">
                  <Icon name="concierge" className="size-5" />
                  {dict.nav.clientCare}
                </span>
                <Icon name="chevron-right" className="size-4" />
              </button>
            </div>
          </nav>
        </div>

        {/* Subpanel, slides over the main panel */}
        <div
          inert={sub === null}
          aria-hidden={sub === null}
          className={cx(
            "absolute inset-0 flex flex-col bg-white transition-transform duration-300 ease-out motion-reduce:transition-none",
            sub ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex h-20 shrink-0 items-center px-8">
            <button ref={backRef} type="button" onClick={back} className={barButton}>
              <Icon name="chevron-left" className="size-5" />
              {t.back}
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-8 pb-10">
            {collection ? (
              <div>
                <h2 className="text-menu font-medium uppercase tracking-button text-brand">{collection.label}</h2>
                {collection.image ? (
                  <Link href={collection.href} onClick={() => close()} tabIndex={-1} className="relative mt-6 block aspect-4/5 overflow-hidden bg-cream">
                    <Image src={collection.image.url} alt={collection.image.altText ?? collection.label} fill sizes="(min-width: 768px) 376px, 100vw" className="object-cover" />
                  </Link>
                ) : null}
                <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6">
                  {collection.products.slice(0, 6).map((product) => (
                    <li key={product.handle}>
                      <ProductCard product={product} layout="compact" sizes="(min-width: 768px) 180px, 45vw" onNavigate={() => close()} />
                    </li>
                  ))}
                </ul>
                <Link
                  href={collection.href}
                  onClick={() => close()}
                  className="mt-8 inline-flex items-center gap-2 text-button font-medium uppercase tracking-button text-brand underline decoration-1 underline-offset-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe"
                >
                  {t.viewAll}
                  <Icon name="chevron-right" className="size-4" />
                </Link>
              </div>
            ) : null}

            {shown?.kind === "studio" ? (
              <div>
                <h2 className="text-menu font-medium uppercase tracking-button text-brand">{t.studio.title}</h2>
                <p className="mt-4 text-ink-muted">{t.studio.intro}</p>
                <address className="mt-8 space-y-6 not-italic">
                  <div>
                    <p className="text-eyebrow font-medium uppercase tracking-eyebrow text-ink-muted">{t.studio.address}</p>
                    <p className="mt-2">
                      {contact.address.street}
                      <br />
                      {contact.address.city}, {contact.address.region} {contact.address.postalCode}
                    </p>
                    <a
                      href={contact.mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 text-small font-medium underline decoration-1 underline-offset-4 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe"
                    >
                      <Icon name="pin" className="size-4" />
                      {t.studio.map}
                    </a>
                  </div>
                  <div>
                    <p className="text-eyebrow font-medium uppercase tracking-eyebrow text-ink-muted">{t.studio.phone}</p>
                    <a href={contact.phoneHref} className="mt-2 inline-flex items-center gap-2 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe">
                      <Icon name="phone" className="size-4" />
                      {contact.phoneDisplay}
                    </a>
                  </div>
                </address>
                <Button href={consultationHref} onClick={() => close()} className="mt-10 w-full">
                  {t.studio.appointment}
                </Button>
              </div>
            ) : null}

            {shown?.kind === "preferences" ? (
              <div>
                <h2 className="text-menu font-medium uppercase tracking-button text-brand">{dict.header.preferences}</h2>
                <div className="-mx-4 mt-6">
                  <PreferencesOptions onDone={() => close()} />
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </dialog>
  );

  return (
    <>
      <button ref={triggerRef} type="button" onClick={open} aria-haspopup="dialog" className={triggerClassName}>
        <Icon name="menu" className="size-6" />
        <span className="sr-only lg:not-sr-only">{t.open}</span>
      </button>
      {isClient ? createPortal(panel, document.body) : null}
    </>
  );
}
