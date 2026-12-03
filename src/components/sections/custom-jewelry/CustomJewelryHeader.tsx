"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Button, Dialog, Icon } from "@/components/ui";
import { cx } from "@/lib/cx";
import { contact } from "@/lib/site";

const links = [
  { label: "What We Create", href: "#what-we-create" },
  { label: "The Process", href: "#process" },
  { label: "Why Us", href: "#why-us" },
  { label: "Our Work", href: "#gallery" },
];

/**
 * Custom Jewelry header (S1): transparent over the hero video, solid cream once the page scrolls.
 * Anchor links to the sections and "Start My Design" (opens the quote builder).
 */
export function CustomJewelryHeader() {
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
        <a href="#top" className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-taupe">
          <Image
            src="/images/brand/logo-horizontal.svg"
            alt="Lalo Stylings"
            width={1494}
            height={192}
            priority
            className={cx("h-auto w-44 md:w-60", !solid && "invert")}
          />
        </a>
        <nav aria-label="Sections" className="hidden lg:block">
          <ul className="flex gap-8">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <span className="hidden sm:block">
            <Button href="#start" variant={solid ? "primary" : "on-image"}>
              Start My Design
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
            <Icon name="menu" label="Open menu" className="size-6" />
          </button>
        </div>
      </div>
      <Dialog open={menuOpen} onClose={() => setMenuOpen(false)} label="Menu" size="fullscreen">
        <nav aria-label="Sections" className="flex min-h-dvh flex-col items-center justify-center gap-6 px-gutter text-center">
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
          <Button href="#start" onClick={() => setMenuOpen(false)} className="mt-4">
            Start My Design
          </Button>
          <a href={contact.phoneHref} className="text-small text-ink-muted">
            {contact.phoneDisplay}
          </a>
        </nav>
      </Dialog>
    </header>
  );
}
