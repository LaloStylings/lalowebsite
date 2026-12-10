"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/layout/Logo";
import { Button, Dialog, Icon } from "@/components/ui";
import { Link, useI18n } from "@/i18n/client";
import type { Dictionary } from "@/i18n/en";
import { cx } from "@/lib/cx";
import { contact } from "@/lib/site";

const anchors = [
  { key: "whatWeCreate", href: "#what-we-create" },
  { key: "process", href: "#process" },
  { key: "whyUs", href: "#why-us" },
  { key: "ourWork", href: "#gallery" },
] as const;

type CustomJewelryHeaderProps = {
  nav: Dictionary["customJewelry"]["nav"];
  startMyDesign: string;
};

/**
 * Custom Jewelry header (S1): transparent over the hero video, solid cream once the page scrolls.
 * Anchor links to the sections and "Start My Design" (opens the quote builder).
 */
export function CustomJewelryHeader({ nav, startMyDesign }: CustomJewelryHeaderProps) {
  const { dict } = useI18n();
  const links = anchors.map((anchor) => ({ label: nav[anchor.key], href: anchor.href }));
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = cx(
    "py-2 text-small transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe",
    solid ? "text-ink hover:text-brand" : "text-cream hover:text-taupe",
  );

  return (
    <header
      data-tone={solid ? "cream" : "brand"}
      className={cx("fixed inset-x-0 top-0 z-40 transition-colors", solid ? "border-b border-line bg-cream" : "bg-transparent")}
    >
      <div className="mx-auto flex h-20 max-w-content items-center justify-between gap-6 px-gutter">
        <Link href="/" className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-taupe">
          <Logo tone={solid ? "dark" : "light"} priority className="w-44 md:w-60" />
        </Link>
        <nav aria-label={nav.label} className="hidden lg:block">
          <ul className="flex gap-8">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <Link href="/collections" className={linkClass}>
                {nav.shop}
              </Link>
            </li>
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <span className="hidden sm:block">
            <Button href="#start" variant={solid ? "primary" : "on-image"}>
              {startMyDesign}
            </Button>
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className={cx(
              "inline-flex size-control items-center justify-center focus-visible:outline-2 focus-visible:outline-taupe lg:hidden",
              solid ? "text-ink" : "text-cream",
            )}
          >
            <Icon name="menu" label={dict.header.openMenu} className="size-6" />
          </button>
        </div>
      </div>
      <Dialog open={menuOpen} onClose={() => setMenuOpen(false)} label={dict.header.menu} size="fullscreen">
        <nav aria-label={nav.label} className="flex min-h-dvh flex-col items-center justify-center gap-6 px-gutter text-center">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-display text-h3 uppercase tracking-heading text-brand focus-visible:outline-2 focus-visible:outline-taupe"
            >
              {link.label}
            </a>
          ))}
          <Link
            href="/collections"
            onClick={() => setMenuOpen(false)}
            className="font-display text-h3 uppercase tracking-heading text-brand focus-visible:outline-2 focus-visible:outline-taupe"
          >
            {nav.shop}
          </Link>
          <Button href="#start" onClick={() => setMenuOpen(false)} className="mt-4">
            {startMyDesign}
          </Button>
          <a href={contact.phoneHref} className="text-small text-ink-muted">
            {contact.phoneDisplay}
          </a>
        </nav>
      </Dialog>
    </header>
  );
}
