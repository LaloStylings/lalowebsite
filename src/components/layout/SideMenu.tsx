"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ProductCard } from "@/components/shop/ProductCard";
import { Icon } from "@/components/ui";
import { Link, useI18n } from "@/i18n/client";
import { fmt } from "@/i18n/format";
import { cx } from "@/lib/cx";
import { lockSmoothScroll } from "@/lib/smoothScroll";
import type { ProductSummary } from "@/lib/shopify/types";
import { consultationHref } from "@/lib/site";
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

/** A navigation link (desktop row, "Shop" and "Gift Guides" blocks of the menu). */
export type MenuLink = { href: string; label: string; sparkle?: boolean };

type Sub = { kind: "collection"; handle: string } | { kind: "preferences" };

const DURATION_MS = 300;
const subscribeNoop = () => () => {};

const itemClass =
  "group flex w-full items-center justify-between gap-4 py-3.5 text-left text-menu font-medium uppercase tracking-button text-ink transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe";
const smallClass =
  "flex w-full items-center justify-between gap-4 py-2 text-left text-small uppercase tracking-button text-ink-muted transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe";
const barButton =
  "inline-flex h-control items-center gap-3 text-button font-medium uppercase tracking-button text-ink transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe";

/** A block of the menu: a small eyebrow title over its links, a fine line above (but the first). */
function Block({ id, title, first, children }: { id: string; title: string; first?: boolean; children: ReactNode }) {
  return (
    <div className={cx(!first && "mt-6 border-t border-line pt-6")}>
      <h2 id={id} className="text-eyebrow font-medium uppercase tracking-eyebrow text-ink-muted">
        {title}
      </h2>
      <ul aria-labelledby={id} className="mt-2">
        {children}
      </ul>
    </div>
  );
}

/**
 * Side menu (Van Cleef & Arpels style): a panel from the left (440px on desktop, full width on
 * mobile) over a dark overlay. Blocks: Shop, Collections (brand collections; each opens a second
 * panel with its pieces that slides over the first one), Gift Guides (active guides only), Custom
 * Jewelry and Our Brand; then Client Care and the wishlist, and the language and currency.
 * Native <dialog>: focus trap; Escape goes back from a subpanel, then closes. The page does not
 * scroll while it is open, and focus returns to the MENU button when it closes.
 */
export function SideMenu({
  collections,
  shop,
  guides,
  onClientCare,
  triggerClassName,
}: {
  collections: MenuCollection[];
  /** "Shop" block: Latest Arrivals, Fine Jewelry, then Everyday and Engagement when they have pieces. */
  shop: MenuLink[];
  /** "Gift Guides" block: one link per active guide (hidden without any). */
  guides: MenuLink[];
  /** Opens the client care panel (after the menu has closed). */
  onClientCare: () => void;
  triggerClassName: string;
}) {
  const { dict } = useI18n();
  const t = dict.menu;
  const wishlistCount = useWishlist().length;
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const blockId = useId();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  // Releases the smooth-scroll pause taken while the menu locks the page.
  const releaseScroll = useRef<(() => void) | null>(null);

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
    releaseScroll.current ??= lockSmoothScroll();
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
        releaseScroll.current?.();
        releaseScroll.current = null;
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
  useEffect(
    () => () => {
      document.documentElement.classList.remove("overflow-hidden");
      releaseScroll.current?.();
    },
    [],
  );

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
      data-lenis-prevent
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
            <Block id={`${blockId}-shop`} title={t.blocks.shop} first>
              {shop.map((link) => (
                <li key={link.href}>{navLink(link.href, link.label)}</li>
              ))}
            </Block>

            {collections.length ? (
              <Block id={`${blockId}-collections`} title={t.blocks.collections}>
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
              </Block>
            ) : null}

            {guides.length ? (
              <Block id={`${blockId}-guides`} title={t.blocks.giftGuides}>
                {guides.map((link) => (
                  <li key={link.href}>
                    {navLink(
                      link.href,
                      <span className="inline-flex items-center gap-2">
                        <Icon name="sparkle" fill="currentColor" strokeWidth={0} className="size-2.5 text-taupe motion-safe:animate-glow" />
                        {link.label}
                      </span>,
                    )}
                  </li>
                ))}
              </Block>
            ) : null}

            <Block id={`${blockId}-custom`} title={t.blocks.customJewelry}>
              <li>{navLink("/custom-jewelry", dict.nav.customJewelry)}</li>
              <li>{navLink(consultationHref, dict.common.bookConsultation)}</li>
            </Block>

            <div className="mt-6 border-t border-line pt-4">{navLink("/about", dict.nav.ourBrand)}</div>

            {/* Client care (closes the menu and opens its panel) and the wishlist, apart at the bottom */}
            <ul className="mt-8 border-t border-line pt-6">
              <li>
                <button type="button" aria-haspopup="dialog" onClick={() => close(onClientCare)} className={smallClass}>
                  <span className="flex items-center gap-2 text-ink">
                    <Icon name="concierge" className="size-5" />
                    {dict.nav.clientCare}
                  </span>
                  <Icon name="chevron-right" className="size-4" />
                </button>
              </li>
              <li>
                {navLink(
                  "/wishlist",
                  <span className="flex items-center gap-2 text-ink">
                    <Icon name="heart" className="size-5" />
                    {t.wishlist}
                    {wishlistCount ? <span>({wishlistCount})</span> : null}
                  </span>,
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
