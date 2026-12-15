"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { CartButton } from "@/components/cart/CartButton";
import { SearchDialog } from "@/components/search/SearchDialog";
import { Icon } from "@/components/ui";
import { Link, useI18n, usePagePath } from "@/i18n/client";
import { fmt } from "@/i18n/format";
import { cx } from "@/lib/cx";
import { collectionHandles, collectionHref, giftGuideHref, giftGuides } from "@/lib/site";
import type { ProductSummary } from "@/lib/shopify/types";
import { useWishlist } from "@/lib/wishlist";
import { AnnouncementBar } from "./AnnouncementBar";
import { ConciergePanel } from "./ConciergePanel";
import { Logo } from "./Logo";
import { MegaMenu, type MegaMenuCollection } from "./MegaMenu";
import { PreferencesSelector } from "./Preferences";
import { SideMenu, type MenuLink } from "./SideMenu";

type SiteHeaderProps = {
  /** Pieces shown in the search panel before typing. */
  searchFeatured: ProductSummary[];
  /** "Everyday" link: only while the everyday collection has published products. */
  everyday: boolean;
  /** "Engagement" link: only while the bands collection has published products. */
  engagement: boolean;
  /** Active gift guides, one link each (side menu); "Gift Guides" shows in the row with at least one. */
  guides: MenuLink[];
  /** Collections of the "Fine Jewelry" Shopify menu (mega menu, side menu accordion); empty hides that column. */
  fineJewelry: MegaMenuCollection[];
};

/** "Fine Jewelry": the link that opens the mega menu on desktop and the accordion in the side menu. */
const FINE_JEWELRY_HREF = "/collections";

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
 * client care, search, wishlist and bag icons on the right. Mobile: menu | logo | client care,
 * search and bag (wishlist and selectors live in the side menu).
 * Home: fixed and transparent over the hero video, turning white and compact on scroll.
 * Other pages: always white and sticky.
 */
export function SiteHeader({ searchFeatured, everyday, engagement, guides, fineJewelry }: SiteHeaderProps) {
  const { dict } = useI18n();
  const path = usePagePath();
  const isHome = path === "/";
  const wishlistCount = useWishlist().length;
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchButton = useRef<HTMLButtonElement>(null);
  const [conciergeOpen, setConciergeOpen] = useState(false);
  const conciergeButton = useRef<HTMLButtonElement>(null);
  const [megaOpen, setMegaOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      // The compact header hides the link row, and the mega menu with it.
      if (window.scrollY > 24) setMegaOpen(false);
    };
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

  // Shop links of the side menu ("Shop" block). Everyday and Engagement only with pieces.
  const everydayLink: MenuLink | null = everyday ? { href: collectionHref(collectionHandles.everyday), label: dict.nav.everyday } : null;
  const engagementLink: MenuLink | null = engagement ? { href: collectionHref(collectionHandles.bands), label: dict.nav.engagement } : null;
  const shopLinks = [
    { href: collectionHref(collectionHandles.newArrivals), label: dict.nav.newArrivals },
    { href: FINE_JEWELRY_HREF, label: dict.nav.fineJewelry },
    everydayLink,
    engagementLink,
  ].filter((link) => link !== null);
  // Desktop row. Gift Guides only with an active guide.
  const navLinks: MenuLink[] = [
    shopLinks[0],
    shopLinks[1],
    ...(everydayLink ? [everydayLink] : []),
    ...(guides.length ? [{ href: "/gift-guides", label: dict.nav.giftGuides, sparkle: true }] : []),
    ...(engagementLink ? [engagementLink] : []),
    { href: "/custom-jewelry", label: dict.nav.customJewelry },
    { href: "/about", label: dict.nav.ourBrand },
  ];
  // "Shop by" column of the mega menu and group of the side menu accordion (fixed destinations).
  const shopBy: MenuLink[] = [
    { href: collectionHref(collectionHandles.newArrivals), label: dict.nav.newArrivals },
    { href: giftGuideHref(giftGuides.christmas), label: dict.menu.fineJewelry.christmasGifts },
    { href: "/collections", label: dict.common.shopAll },
  ];
  // The most specific link that matches the page (Latest Arrivals before Fine Jewelry).
  const activeHref = navLinks
    .map((link) => link.href)
    .filter((href) => path === href || path.startsWith(`${href}/`))
    .sort((a, b) => b.length - a.length)[0];

  // An open mega menu turns the home header white, like the scrolled one.
  const transparent = isHome && !scrolled && !megaOpen;
  const compact = scrolled;
  const tone = transparent ? "text-cream hover:text-taupe" : "text-ink hover:text-brand";

  const menuButton = cx(
    "-ml-3 inline-flex h-control items-center gap-3 px-3 text-button font-medium uppercase tracking-button transition-colors",
    "focus-visible:outline-2 focus-visible:outline-taupe",
    tone,
  );
  // Phones: 40px icons (above the 24px minimum) so client care, search and bag fit beside the
  // centered logo; under the xs breakpoint (416px) the logo and side padding shrink too.
  const iconLink = cx(
    "group relative inline-flex size-control items-center justify-center transition-colors max-sm:size-10",
    "focus-visible:outline-2 focus-visible:outline-taupe",
    tone,
  );

  return (
    <>
      <header
        data-tone={transparent ? "brand" : undefined}
        className={cx("fixed inset-x-0 top-0 z-40 transition-colors", transparent ? "bg-transparent" : "border-b border-line bg-white")}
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

        <div className="px-5 max-xs:px-4 md:px-10">
          {/* Top row (menu and selector | logo | icons) and, from lg up, the link row under the logo.
            DOM order keeps the tab order: menu, selector, logo, links, icons. */}
          <div
            className={cx(
              "grid grid-cols-[1fr_auto_1fr] items-center transition-all",
              compact ? "grid-rows-[4rem_auto]" : "grid-rows-[5rem_auto] lg:grid-rows-[6rem_auto]",
            )}
          >
            <div className="flex items-center gap-6">
              <SideMenu
                shop={shopLinks}
                fineJewelry={{ href: FINE_JEWELRY_HREF, collections: fineJewelry, shopBy }}
                guides={guides}
                onClientCare={() => setConciergeOpen(true)} triggerClassName={menuButton} />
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
                className={cx("transition-all max-xs:w-28", compact ? "w-36 lg:w-44" : "w-40 lg:w-64")}
              />
            </Link>

            {/* Desktop link row: hidden on scroll (opacity and height), the side menu keeps the full navigation */}
            <nav
              aria-label={dict.nav.main}
              inert={compact}
              className={cx(
                "col-span-3 row-start-2 hidden transition-[grid-template-rows,opacity] duration-300 lg:grid",
                compact ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100",
              )}
            >
              <div className="overflow-hidden">
                {/* Up to 7 links: from 1024 to 1279px a slightly smaller type and gap keep them on one line */}
                <ul className="flex h-10 items-start justify-center gap-3 xl:gap-7">
                  {navLinks.map((link) => {
                    const linkClass = cx(
                      "flex h-6 items-center gap-1.5 text-eyebrow font-normal whitespace-nowrap uppercase tracking-nav xl:text-button decoration-1 underline-offset-6 transition-colors hover:underline",
                      "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-taupe",
                      (link.href === activeHref || (link.href === FINE_JEWELRY_HREF && megaOpen)) && "underline",
                      tone,
                    );
                    return link.href === FINE_JEWELRY_HREF ? (
                      <MegaMenu
                        key={link.href}
                        link={link}
                        triggerClassName={linkClass}
                        current={link.href === activeHref}
                        collections={fineJewelry}
                        shopBy={shopBy}
                        open={megaOpen && !compact}
                        onOpenChange={setMegaOpen}
                      />
                    ) : (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={link.href === activeHref ? "page" : undefined}
                        className={linkClass}
                      >
                        {link.sparkle ? (
                          <Icon
                            name="sparkle"
                            fill="currentColor"
                            strokeWidth={0}
                            className={cx("size-2.5 motion-safe:animate-glow", transparent ? "text-cream" : "text-taupe")}
                          />
                        ) : null}
                        {link.label}
                      </Link>
                    </li>
                    );
                  })}
                </ul>
              </div>
            </nav>

            <div className="col-start-3 row-start-1 -mr-3.5 flex items-center justify-end max-sm:-mr-3">
              <span className="group relative inline-flex">
                <button
                  ref={conciergeButton}
                  type="button"
                  onClick={() => setConciergeOpen(true)}
                  aria-label={dict.nav.clientCare}
                  aria-haspopup="dialog"
                  className={iconLink}
                >
                  <Icon name="concierge" />
                </button>
                <Tooltip>{dict.nav.clientCare}</Tooltip>
              </span>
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
        <ConciergePanel
          open={conciergeOpen}
          onClose={() => {
            setConciergeOpen(false);
            requestAnimationFrame(() => conciergeButton.current?.focus());
          }}
        />
      </header>
      {/* Interior pages: the header is fixed, so this spacer keeps the page below the EXPANDED
        header. It never changes on scroll (only the header compacts), so nothing jumps.
        Heights: announcement bar 2.05rem (py-2 + 12px x 1.4) + top row 5rem (6rem from lg) +
        link row 2.5rem (lg only) + 1px border; minus the bar when it was dismissed. */}
      {isHome ? null : (
        <div
          aria-hidden="true"
          className={cx(
            "h-[calc(2.05rem+5rem+1px)] lg:h-[calc(2.05rem+6rem+2.5rem+1px)]",
            "in-data-[announcement=hidden]:h-[calc(5rem+1px)] lg:in-data-[announcement=hidden]:h-[calc(6rem+2.5rem+1px)]",
          )}
        />
      )}
    </>
  );
}
