"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Icon } from "@/components/ui";
import { Link, useI18n } from "@/i18n/client";
import { cx } from "@/lib/cx";
import { lockSmoothScroll } from "@/lib/smoothScroll";
import { consultationHref } from "@/lib/site";
import { useWishlist } from "@/lib/wishlist";
import type { MegaMenuCollection } from "./MegaMenu";
import { PreferencesOptions, PreferencesSummary, usePreferencesLabel } from "./Preferences";

/** A navigation link (desktop row, "Shop" and "Gift Guides" blocks of the menu). */
export type MenuLink = { href: string; label: string; sparkle?: boolean };

type Sub = { kind: "preferences" };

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
 * mobile) over a dark overlay. Blocks: Shop (its "Fine Jewelry" accordion lists the collections of
 * the Shopify menu), Gift Guides (active guides only), Custom Jewelry and Our Brand; then Client
 * Care and the wishlist, and the language and currency (a second panel that slides over the first).
 * Native <dialog>: focus trap; Escape goes back from a subpanel, then closes. The page does not
 * scroll while it is open, and focus returns to the MENU button when it closes.
 */
export function SideMenu({
  shop,
  fineJewelry,
  guides,
  onClientCare,
  triggerClassName,
}: {
  /** "Shop" block: Latest Arrivals, Fine Jewelry, then Everyday and Engagement when they have pieces. */
  shop: MenuLink[];
  /** The "Shop" link with this href becomes an accordion: Collections (Shopify menu, hidden when empty) and Shop by. */
  fineJewelry: { href: string; collections: MegaMenuCollection[]; shopBy: MenuLink[] };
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
  const [fineJewelryOpen, setFineJewelryOpen] = useState(false);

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
              {shop.map((link) =>
                link.href === fineJewelry.href ? (
                  <li key={link.href}>
                    <button
                      type="button"
                      aria-expanded={fineJewelryOpen}
                      aria-controls={`${blockId}-fine-jewelry`}
                      onClick={() => setFineJewelryOpen((value) => !value)}
                      className={itemClass}
                    >
                      {link.label}
                      <Icon
                        name="chevron-down"
                        className={cx("size-4 transition-transform motion-reduce:transition-none", fineJewelryOpen && "rotate-180")}
                      />
                    </button>
                    <div id={`${blockId}-fine-jewelry`} hidden={!fineJewelryOpen} className="pb-2 pl-4">
                      {[
                        { key: "collections", title: t.fineJewelry.collections, links: fineJewelry.collections.map(({ href, label }) => ({ href, label })) },
                        { key: "shop-by", title: t.fineJewelry.shopBy, links: fineJewelry.shopBy },
                      ]
                        .filter((group) => group.links.length)
                        .map((group) => (
                          <div key={group.key} className="mt-4 first:mt-1">
                            <p id={`${blockId}-fj-${group.key}`} className="text-eyebrow font-medium uppercase tracking-eyebrow text-ink-muted">
                              {group.title}
                            </p>
                            <ul aria-labelledby={`${blockId}-fj-${group.key}`} className="mt-1">
                              {group.links.map((item) => (
                                <li key={item.href}>{navLink(item.href, item.label, smallClass)}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                    </div>
                  </li>
                ) : (
                  <li key={link.href}>{navLink(link.href, link.label)}</li>
                ),
              )}
            </Block>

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
