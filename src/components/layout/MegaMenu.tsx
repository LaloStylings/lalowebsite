"use client";

import Image from "next/image";
import { Link, useI18n } from "@/i18n/client";
import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/components/ui";
import { cx } from "@/lib/cx";
import type { NavLink } from "@/lib/site";

export type FeaturedProduct = {
  title: string;
  href: string;
  image: { url: string; altText: string | null } | null;
};

type MegaMenuProps = {
  shopByStyle: NavLink[];
  collections: NavLink[];
  featured: FeaturedProduct | null;
  triggerClassName: string;
  /** Lets the header turn solid while the menu is open. */
  onOpenChange?: (open: boolean) => void;
};

const columnTitle = "text-eyebrow font-medium uppercase tracking-eyebrow text-ink-muted";
const menuLink =
  "block py-2 font-display text-h4 uppercase tracking-heading text-brand transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe";

/**
 * "Shop" mega menu (disclosure pattern): opens on click, hover or keyboard; Escape,
 * a click outside or following a link closes it.
 */
export function MegaMenu({ shopByStyle, collections, featured, triggerClassName, onOpenChange }: MegaMenuProps) {
  const { dict } = useI18n();
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    onOpenChange?.(open);
  }, [open, onOpenChange]);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  // Hover opens; leaving closes after a short delay so the pointer can travel to the panel.
  const hoverOpen = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hoverClose = () => {
    closeTimer.current = window.setTimeout(() => setOpen(false), 200);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div ref={rootRef} onMouseEnter={hoverOpen} onMouseLeave={hoverClose}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className={triggerClassName}
      >
        {dict.common.shop}
        <Icon name="chevron-down" className={cx("size-4 transition-transform", open && "rotate-180")} />
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full z-30 border-y border-line bg-white"
      >
        <div className="mx-auto grid max-w-content gap-10 px-gutter py-10 lg:grid-cols-4">
          {shopByStyle.length > 0 ? (
            <div>
              <p className={columnTitle}>{dict.nav.shopByStyle}</p>
              <ul className="mt-4">
                {shopByStyle.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} onClick={close} className={menuLink}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <div>
            <p className={columnTitle}>{dict.nav.collections}</p>
            <ul className="mt-4">
              {collections.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} onClick={close} className={menuLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/collections" onClick={close} className={menuLink}>
                  {dict.common.shopAll}
                </Link>
              </li>
            </ul>
          </div>
          {featured ? (
            <Link
              href={featured.href}
              onClick={close}
              className="group col-span-2 grid grid-cols-2 items-center gap-6 bg-cream p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe"
            >
              <div className="relative aspect-square overflow-hidden bg-white">
                {featured.image ? (
                  <Image
                    src={featured.image.url}
                    alt={featured.image.altText ?? featured.title}
                    fill
                    sizes="240px"
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                ) : null}
              </div>
              <div>
                <p className={columnTitle}>{dict.header.justArrived}</p>
                <p className="mt-3 font-display text-h3 uppercase tracking-heading text-brand">{featured.title}</p>
                <p className="mt-4 text-small font-medium underline decoration-1 underline-offset-4">{dict.common.shopNewArrivals}</p>
              </div>
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}
