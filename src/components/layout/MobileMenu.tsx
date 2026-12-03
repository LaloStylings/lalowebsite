"use client";

import { Link, useI18n } from "@/i18n/client";
import { useState } from "react";
import { Button, Dialog, Icon } from "@/components/ui";
import { cx } from "@/lib/cx";
import { consultationHref, contact, type NavLink } from "@/lib/site";
import { Logo } from "./Logo";
import { CurrencySelector, LanguageSelector } from "./Preferences";

type MobileMenuProps = {
  shopByStyle: NavLink[];
  collections: NavLink[];
  primary: NavLink[];
  /** Classes for the hamburger button (its color follows the header). */
  triggerClassName?: string;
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
export function MobileMenu({ shopByStyle, collections, primary, triggerClassName }: MobileMenuProps) {
  const { dict } = useI18n();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        className={cx("-ml-3", triggerClassName)}
      >
        <Icon name="menu" label={dict.header.openMenu} className="size-6" />
      </button>
      <Dialog open={open} onClose={close} label={dict.header.menu} size="left">
        <div className="flex min-h-dvh flex-col px-6 pt-6 pb-8">
          <Link href="/" onClick={close} className="self-start">
            <Logo className="w-40" />
          </Link>
          <nav aria-label={dict.nav.main} className="mt-8">
            <Group title={dict.nav.shopByStyle} links={shopByStyle} onNavigate={close} />
            <Group title={dict.nav.collections} links={[...collections, { label: dict.common.shopAll, href: "/collections" }]} onNavigate={close} />
            <ul>
              {[...primary, { label: dict.nav.contact, href: "/contact" }].map((link) => (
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
              {dict.common.bookConsultation}
            </Button>
            <address className="mt-6 space-y-3 text-small not-italic">
              <Link href="/contact" onClick={close} className="flex items-start gap-3 text-ink hover:text-brand">
                <Icon name="pin" className="mt-0.5 size-4" />
                <span>
                  {contact.address.street}, {contact.address.city}, {contact.address.region} {contact.address.postalCode}
                </span>
              </Link>
              <a href={contact.phoneHref} className="flex items-center gap-3 text-ink hover:text-brand">
                <Icon name="phone" className="size-4" />
                {contact.phoneDisplay}
              </a>
            </address>
            <div className="mt-8 flex items-center gap-6 border-t border-line pt-6 text-ink" role="group" aria-label={dict.header.preferences}>
              <LanguageSelector variant="panel" className="text-ink hover:text-brand" />
              <CurrencySelector variant="panel" className="text-ink hover:text-brand" />
            </div>
          </div>
        </div>
      </Dialog>
    </>
  );
}
