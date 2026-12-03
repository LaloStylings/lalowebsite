"use client";

import Link from "next/link";
import { useState } from "react";
import { Dialog, Icon } from "@/components/ui";
import type { NavLink } from "@/lib/site";
import { Logo } from "./Logo";

const itemClass =
  "block py-3 font-display text-h3 uppercase tracking-heading text-brand transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-taupe";

/** Hamburger button + full-screen menu for tablet and mobile. */
export function MobileMenu({ items }: { items: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  if (items.length === 0) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        className="inline-flex size-control items-center justify-center text-ink transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-taupe"
      >
        <Icon name="menu" label="Open menu" className="size-6" />
      </button>
      <Dialog open={open} onClose={close} label="Menu" size="fullscreen">
        <div className="flex min-h-dvh flex-col items-center px-gutter pt-6 pb-16 text-center">
          <Link href="/" onClick={close}>
            <Logo className="w-24" />
          </Link>
          <nav aria-label="Main" className="mt-12">
            <ul>
              {items.map((item) =>
                item.children ? (
                  <li key={item.label} className="py-3">
                    <span className="text-eyebrow font-medium uppercase tracking-eyebrow text-ink-muted">{item.label}</span>
                    <ul>
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link href={child.href} onClick={close} className={itemClass}>
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link href={item.href} onClick={close} className={itemClass}>
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
        </div>
      </Dialog>
    </>
  );
}
