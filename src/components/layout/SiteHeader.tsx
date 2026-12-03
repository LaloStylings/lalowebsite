"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { CartButton } from "@/components/cart/CartButton";
import { SearchDialog } from "@/components/search/SearchDialog";
import { Icon } from "@/components/ui";
import { Link, useI18n, usePagePath } from "@/i18n/client";
import { fmt } from "@/i18n/format";
import { cx } from "@/lib/cx";
import type { ProductSummary } from "@/lib/shopify/types";
import { useWishlist } from "@/lib/wishlist";
import { AnnouncementBar } from "./AnnouncementBar";
import { Logo } from "./Logo";
import { PreferencesSelector } from "./Preferences";
import { SideMenu, type MenuCollection } from "./SideMenu";

type SiteHeaderProps = {
  /** Collections of the side menu (only those with published products). */
  collections: MenuCollection[];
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
 * Global header, a single row at full width (Van Cleef & Arpels style): fixed side padding instead
 * of the 1280px container, and a 3-column grid whose middle column keeps the logo centered on the
 * screen whatever the width of the side blocks.
 * Desktop: "MENU" and the language and currency selector on the left, the logo in the center,
 * search, wishlist and bag icons on the right. Mobile: menu | logo | search and bag (wishlist
 * and selectors live in the side menu).
 * Home: fixed and transparent over the hero video, turning white and compact on scroll.
 * Other pages: always white and sticky.
 */
export function SiteHeader({ collections, searchFeatured }: SiteHeaderProps) {
  const { dict } = useI18n();
  const isHome = usePagePath() === "/";
  const wishlistCount = useWishlist().length;
  const [scrolled, setScrolled] = useState(false);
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

  const transparent = isHome && !scrolled;
  const compact = scrolled;
  const tone = transparent ? "text-cream hover:text-taupe" : "text-ink hover:text-brand";

  const menuButton = cx(
    "-ml-3 inline-flex h-control items-center gap-3 px-3 text-button font-medium uppercase tracking-button transition-colors",
    "focus-visible:outline-2 focus-visible:outline-taupe",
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

      <div className="px-5 md:px-10">
        {/* Top row */}
        <div className={cx("grid grid-cols-[1fr_auto_1fr] items-center transition-all", compact ? "h-16" : "h-20 lg:h-24")}>
          <div className="flex items-center gap-6">
            <SideMenu collections={collections} triggerClassName={menuButton} />
            <div className="hidden lg:block">
              <PreferencesSelector className={tone} />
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

          <div className="-mr-3.5 flex items-center justify-end">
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
            <span className="group relative hidden lg:inline-flex">
              <Link
                href="/wishlist"
                aria-label={wishlistCount === 1 ? dict.wishlist.headerLabelOne : fmt(dict.wishlist.headerLabel, { count: wishlistCount })}
                className={iconLink}
              >
                <Icon name="heart" />
                {wishlistCount > 0 ? (
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 right-0.5 inline-flex size-4 items-center justify-center bg-brand text-eyebrow text-cream"
                  >
                    {wishlistCount}
                  </span>
                ) : null}
              </Link>
              <Tooltip>{dict.menu.wishlist}</Tooltip>
            </span>
            <span className="group relative inline-flex">
              <CartButton className={iconLink} />
              <Tooltip>{dict.header.bag}</Tooltip>
            </span>
          </div>
        </div>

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
