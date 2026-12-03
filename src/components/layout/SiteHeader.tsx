"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { CartButton } from "@/components/cart/CartButton";
import { Icon } from "@/components/ui";
import { cx } from "@/lib/cx";
import { consultationHref, contact, primaryNav, type NavLink } from "@/lib/site";
import { AnnouncementBar } from "./AnnouncementBar";
import { Logo } from "./Logo";
import { MegaMenu, type FeaturedProduct } from "./MegaMenu";
import { MobileMenu } from "./MobileMenu";

type SiteHeaderProps = {
  shopByStyle: NavLink[];
  collections: NavLink[];
  featured: FeaturedProduct | null;
};

/** Small label under an icon, shown on hover and keyboard focus (the link keeps its aria-label). */
function Tooltip({ children }: { children: ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute top-full left-1/2 z-10 mt-1 -translate-x-1/2 bg-ink px-2 py-1 text-eyebrow whitespace-nowrap text-cream opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
    >
      {children}
    </span>
  );
}

/**
 * Global header (two rows on desktop, one on mobile).
 * Home: fixed and transparent over the hero video, turning white and compact on scroll
 * or when the mega menu opens. Other pages: always white and sticky.
 */
export function SiteHeader({ shopByStyle, collections, featured }: SiteHeaderProps) {
  const isHome = usePathname() === "/";
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const transparent = isHome && !scrolled && !megaOpen;
  const compact = scrolled;

  const textLink = cx(
    "inline-flex items-center gap-2 text-button font-medium uppercase tracking-button transition-colors",
    "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-taupe",
    transparent ? "text-cream hover:text-taupe" : "text-ink hover:text-brand",
  );
  const iconLink = cx(
    "group relative inline-flex size-control items-center justify-center transition-colors",
    "focus-visible:outline-2 focus-visible:outline-taupe",
    transparent ? "text-cream hover:text-taupe" : "text-ink hover:text-brand",
  );

  return (
    <header
      data-tone={transparent ? "brand" : undefined}
      className={cx(
        "inset-x-0 top-0 z-40 transition-colors",
        isHome ? "fixed" : "sticky",
        transparent ? "bg-transparent" : "border-b border-line bg-white",
      )}
    >
      {/* Soft dark gradient keeps the transparent header readable over the video */}
      <div
        aria-hidden="true"
        className={cx(
          "pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-ink/60 to-transparent transition-opacity",
          transparent ? "opacity-100" : "opacity-0",
        )}
      />

      <div className={cx(compact && "hidden")}>
        <AnnouncementBar />
      </div>

      <div className="mx-auto max-w-content px-gutter">
        {/* Top row */}
        <div className={cx("grid grid-cols-3 items-center transition-all", compact ? "h-16" : "h-20 lg:h-24")}>
          <div className="flex items-center">
            <div className="lg:hidden">
              <MobileMenu
                shopByStyle={shopByStyle}
                collections={collections}
                primary={primaryNav}
                triggerClassName={iconLink}
              />
            </div>
            <span className="lg:hidden">
              <Link href="/search" aria-label="Search" className={iconLink}>
                <Icon name="search" />
              </Link>
            </span>
            <span className="hidden lg:inline">
              <Link href="/search" className={textLink}>
                <Icon name="search" />
                Search
              </Link>
            </span>
          </div>

          <Link
            href="/"
            aria-label="Lalo Stylings, home"
            className="justify-self-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-taupe"
          >
            <Logo
              tone={transparent ? "light" : "dark"}
              priority
              className={cx("transition-all", compact ? "w-36 lg:w-44" : "w-40 lg:w-64")}
            />
          </Link>

          <div className="flex items-center justify-end">
            <span className="hidden lg:flex">
              <Link href="/contact" aria-label="Visit our Los Angeles studio" className={iconLink}>
                <Icon name="pin" />
                <Tooltip>Our studio</Tooltip>
              </Link>
              <a href={contact.phoneHref} aria-label={`Call us at ${contact.phoneDisplay}`} className={iconLink}>
                <Icon name="phone" />
                <Tooltip>{contact.phoneDisplay}</Tooltip>
              </a>
            </span>
            <span className="group relative inline-flex">
              <CartButton className={iconLink} />
              <Tooltip>Bag</Tooltip>
            </span>
          </div>
        </div>

        {/* Bottom row (desktop) */}
        <nav aria-label="Main" className={cx("hidden lg:block", compact ? "pb-3" : "pb-5")}>
          <ul className="flex items-center justify-center gap-12">
            <li>
              <MegaMenu
                shopByStyle={shopByStyle}
                collections={collections}
                featured={featured}
                triggerClassName={textLink}
                onOpenChange={setMegaOpen}
              />
            </li>
            {primaryNav.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={textLink}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href={consultationHref} className={textLink}>
                Book a Consultation
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
