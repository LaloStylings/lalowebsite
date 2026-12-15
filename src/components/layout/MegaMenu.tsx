"use client";

import Image from "next/image";
import { useEffect, useId, useRef, type FocusEvent, type KeyboardEvent, type PointerEvent } from "react";
import { Container } from "@/components/ui";
import { Link, useI18n } from "@/i18n/client";
import { cx } from "@/lib/cx";
import type { MenuLink } from "./SideMenu";

/** A collection of the "Fine Jewelry" Shopify menu: name, link and image (collection image or editorial hero). */
export type MegaMenuCollection = { label: string; href: string; image: { url: string; altText: string | null } | null };

/** Wait before closing when the pointer leaves, so crossing the gap to the panel does not flicker. */
const CLOSE_DELAY_MS = 200;

const columnTitle = "text-eyebrow font-medium uppercase tracking-eyebrow text-ink-muted";
const panelLink = cx(
  "inline-flex py-1.5 text-eyebrow font-normal uppercase tracking-nav text-ink xl:text-button decoration-1 underline-offset-6 transition-colors hover:text-brand hover:underline",
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-taupe",
);

/**
 * "Fine Jewelry" in the desktop link row: still a link to /collections, and on hover (mouse) or
 * keyboard focus it opens a full-width panel under the header with the Shopify menu collections,
 * the fixed "Shop by" links and a featured card (first collection, only with an image).
 * Escape closes it and returns focus to the link; tabbing out of the panel closes it. The panel
 * follows the link in the DOM, so Tab walks into it. The wheel over the panel does not scroll the page.
 */
export function MegaMenu({
  link,
  triggerClassName,
  current,
  collections,
  shopBy,
  open,
  onOpenChange,
}: {
  link: MenuLink;
  triggerClassName: string;
  current: boolean;
  collections: MegaMenuCollection[];
  shopBy: MenuLink[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { dict } = useI18n();
  const t = dict.menu.fineJewelry;
  const panelId = useId();
  const itemRef = useRef<HTMLLIElement>(null);
  const triggerRef = useRef<HTMLAnchorElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const hovered = useRef(false);
  // Set while focus goes back to the link after Escape, so that focus does not reopen the panel.
  const returningFocus = useRef(false);

  const show = () => {
    window.clearTimeout(closeTimer.current);
    onOpenChange(true);
  };
  const hide = () => {
    window.clearTimeout(closeTimer.current);
    onOpenChange(false);
  };

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  // Escape closes the panel even when the mouse opened it; focus returns to the link if it was inside.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const focusInside = itemRef.current?.contains(document.activeElement);
      window.clearTimeout(closeTimer.current);
      onOpenChange(false);
      if (focusInside) {
        returningFocus.current = true;
        triggerRef.current?.focus();
        returningFocus.current = false;
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  // The wheel over the panel scrolls nothing (Lenis skips it through data-lenis-prevent, the page through this).
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const onWheel = (event: WheelEvent) => event.preventDefault();
    panel.addEventListener("wheel", onWheel, { passive: false });
    return () => panel.removeEventListener("wheel", onWheel);
  }, []);

  const onPointerEnter = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    hovered.current = true;
    show();
  };
  const onPointerLeave = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    hovered.current = false;
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => onOpenChange(false), CLOSE_DELAY_MS);
  };
  // Focus leaving the link and the panel closes it (unless the mouse is still over them).
  const onBlur = (event: FocusEvent<HTMLLIElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null) && !hovered.current) hide();
  };
  const onTriggerKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowDown") return;
    event.preventDefault();
    show();
    requestAnimationFrame(() => panelRef.current?.querySelector<HTMLAnchorElement>("a[href]")?.focus());
  };

  const feature = collections[0]?.image ? collections[0] : null;

  return (
    <li ref={itemRef} onPointerEnter={onPointerEnter} onPointerLeave={onPointerLeave} onBlur={onBlur}>
      <Link
        ref={triggerRef}
        href={link.href}
        aria-current={current ? "page" : undefined}
        aria-expanded={open}
        aria-controls={panelId}
        onFocus={(event) => {
          if (!returningFocus.current && event.currentTarget.matches(":focus-visible")) show();
        }}
        onKeyDown={onTriggerKeyDown}
        onClick={hide}
        className={triggerClassName}
      >
        {link.label}
      </Link>

      <div
        ref={panelRef}
        id={panelId}
        hidden={!open}
        data-lenis-prevent
        className="absolute inset-x-0 top-full border-b border-line bg-white text-ink motion-safe:animate-drop-in"
      >
        <Container className="grid grid-cols-12 gap-10 py-10">
          {collections.length ? (
            <div className="col-span-3">
              <p id={`${panelId}-collections`} className={columnTitle}>
                {t.collections}
              </p>
              <ul aria-labelledby={`${panelId}-collections`} className="mt-4">
                {collections.map((collection) => (
                  <li key={collection.href}>
                    <Link href={collection.href} onClick={hide} className={panelLink}>
                      {collection.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="col-span-3">
            <p id={`${panelId}-shop-by`} className={columnTitle}>
              {t.shopBy}
            </p>
            <ul aria-labelledby={`${panelId}-shop-by`} className="mt-4">
              {shopBy.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={hide} className={panelLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {feature?.image ? (
            <Link
              href={feature.href}
              onClick={hide}
              className="group col-span-4 col-start-9 block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-taupe"
            >
              <span className="relative block aspect-3/2 overflow-hidden bg-cream">
                <Image
                  src={feature.image.url}
                  alt={feature.image.altText ?? ""}
                  fill
                  sizes="(min-width: 1280px) 400px, 30vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                />
              </span>
              <span className="mt-4 block font-serif text-h4 text-ink">{feature.label}</span>
              <span className="mt-1 inline-block text-eyebrow uppercase tracking-nav text-ink underline decoration-1 underline-offset-6 xl:text-button">
                {t.discover}
              </span>
            </Link>
          ) : null}
        </Container>
      </div>
    </li>
  );
}
