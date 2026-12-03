"use client";

import Link from "next/link";
import { useState } from "react";
import { Button, Dialog, Icon } from "@/components/ui";
import { consultationHref, contact, type NavLink } from "@/lib/site";
import { Logo } from "./Logo";

type MobileMenuProps = {
  shopByStyle: NavLink[];
  collections: NavLink[];
  primary: NavLink[];
};

const linkClass =
  "block py-3 font-display text-h4 uppercase tracking-heading text-brand transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe";

function Group({ title, links, onNavigate }: { title: string; links: NavLink[]; onNavigate: () => void }) {
  if (links.length === 0) return null;
  return (
    <details className="group border-b border-line">
      <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-button font-medium uppercase tracking-button focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe [&::-webkit-details-marker]:hidden">
        {title}
        <Icon name="chevron-down" className="size-4 transition-transform group-open:rotate-180" />
      </summary>
      <ul className="pb-4">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} onClick={onNavigate} className={linkClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}

/**
 * Hamburger + side panel for tablet and mobile. The native <dialog> traps focus
 * and closes with Escape; sections are accordions.
 */
export function MobileMenu({ shopByStyle, collections, primary }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        className="-ml-3 inline-flex size-control items-center justify-center text-ink transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-taupe"
      >
        <Icon name="menu" label="Open menu" className="size-6" />
      </button>
      <Dialog open={open} onClose={close} label="Menu" size="left">
        <div className="flex min-h-dvh flex-col px-6 pt-6 pb-8">
          <Link href="/" onClick={close} className="self-start">
            <Logo className="w-20" />
          </Link>
          <nav aria-label="Main" className="mt-8">
            <Group title="Shop by Style" links={shopByStyle} onNavigate={close} />
            <Group title="Collections" links={[...collections, { label: "Shop All", href: "/collections" }]} onNavigate={close} />
            <ul>
              {[...primary, { label: "Contact", href: "/contact" }].map((link) => (
                <li key={link.href} className="border-b border-line">
                  <Link href={link.href} onClick={close} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto pt-10">
            <Button href={consultationHref} onClick={close} className="w-full">
              Book a Consultation
            </Button>
            <a href={contact.phoneHref} className="mt-4 block text-center text-small text-ink-muted hover:text-brand">
              {contact.phoneDisplay}
            </a>
          </div>
        </div>
      </Dialog>
    </>
  );
}
