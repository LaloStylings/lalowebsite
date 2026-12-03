"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { CartButton } from "@/components/cart/CartButton";
import { SearchDialog } from "@/components/search/SearchDialog";
import { Icon } from "@/components/ui";
import { Link, useI18n, usePagePath } from "@/i18n/client";
import { fmt } from "@/i18n/format";
import { cx } from "@/lib/cx";
import type { ProductSummary } from "@/lib/shopify/types";
import { consultationHref, contact, type NavLink } from "@/lib/site";
import { AnnouncementBar } from "./AnnouncementBar";
import { Logo } from "./Logo";
import { MegaMenu, type FeaturedProduct } from "./MegaMenu";
import { MobileMenu } from "./MobileMenu";
import { CurrencySelector, LanguageSelector } from "./Preferences";

type SiteHeaderProps = {
  shopByStyle: NavLink[];
  collections: NavLink[];
  primary: NavLink[];
  featured: FeaturedProduct | null;
  /** Pieces shown in the search panel before typing. */
  searchFeatured: ProductSummary[];
};

/** Small label under an icon, shown on hover and keyboard focus (the control keeps its aria-label). */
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

/** True when the key press comes from a field where "/" must be typed. */
function isTyping(target: EventTarget | null) {
  const element = target as HTMLElement | null;
  return Boolean(element && (element.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(element.tagName)));
}

/**
 * Global header (two rows on desktop, one on mobile).
 * Desktop top row: language and currency on the left, logo in the center, search, studio,
 * phone and bag icons on the right. Mobile: menu | logo | search and bag.
 * Home: fixed and transparent over the hero video, turning white and compact on scroll
 * or when the mega menu opens. Other pages: always white and sticky.
 */
export function SiteHeader({ shopByStyle, collections, primary, featured, searchFeatured }: SiteHeaderProps) {
  const { dict } = useI18n();
  const isHome = usePagePath() === "/";
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keyboard shortcut "/" opens the search (unless the visitor is typing in a field or a dialog is open).
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey || isTyping(event.target)) return;
      if (document.querySelector("dialog[open]")) return;
      event.preventDefault();
      setSearchOpen(true);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const transparent = isHome && !scrolled && !megaOpen;
  const compact = scrolled;
  const tone = transparent ? "text-cream hover:text-taupe" : "text-ink hover:text-brand";

  const textLink = cx(
    "inline-flex items-center gap-2 text-button font-medium uppercase tracking-button transition-colors",
    "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-taupe",
    tone,
  );
  const iconLink = cx(
    "group relative inline-flex size-control items-center justify-center transition-colors",
    "focus-visible:outline-2 focus-visible:outline-taupe",
    tone,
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
              <MobileMenu shopByStyle={shopByStyle} collections={collections} primary={primary} triggerClassName={iconLink} />
            </div>
            <div className="hidden items-center gap-6 lg:flex">
              <LanguageSelector variant="header" className={tone} />
              <CurrencySelector variant="header" className={tone} />
            </div>
          </div>

          <Link
            href="/"
            aria-label={dict.header.homeLink}
            className="justify-self-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-taupe"
          >
            <Logo
              tone={transparent ? "light" : "dark"}
              priority
              className={cx("transition-all", compact ? "w-36 lg:w-44" : "w-40 lg:w-64")}
            />
          </Link>

          <div className="flex items-center justify-end">
            <span className="group relative inline-flex">
              <button
                ref={searchButton}
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label={dict.search.open}
                aria-haspopup="dialog"
                aria-keyshortcuts="/"
                className={iconLink}
              >
                <Icon name="search" />
              </button>
              <Tooltip>{dict.header.search}</Tooltip>
            </span>
            <span className="hidden lg:flex">
              <Link href="/contact" aria-label={dict.header.studio} className={iconLink}>
                <Icon name="pin" />
                <Tooltip>{dict.header.studioTooltip}</Tooltip>
              </Link>
              <a href={contact.phoneHref} aria-label={fmt(dict.header.call, { phone: contact.phoneDisplay })} className={iconLink}>
                <Icon name="phone" />
                <Tooltip>{contact.phoneDisplay}</Tooltip>
              </a>
            </span>
            <span className="group relative inline-flex">
              <CartButton className={iconLink} />
              <Tooltip>{dict.header.bag}</Tooltip>
            </span>
          </div>
        </div>

        {/* Bottom row (desktop) */}
        <nav aria-label={dict.nav.main} className={cx("hidden lg:block", compact ? "pb-3" : "pb-5")}>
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
            {primary.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={textLink}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href={consultationHref} className={textLink}>
                {dict.common.bookConsultation}
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <SearchDialog
        open={searchOpen}
        onClose={() => {
          setSearchOpen(false);
          // The dialog was opened with the icon or the "/" shortcut: focus returns to the search icon.
          requestAnimationFrame(() => searchButton.current?.focus());
        }}
        featured={searchFeatured}
      />
    </header>
  );
}
