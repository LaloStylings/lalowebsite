import { cacheLife } from "next/cache";
import Image from "next/image";
import type { ReactNode } from "react";
import { Container, Icon, type IconName } from "@/components/ui";
import { Link } from "@/i18n/client";
import { collectionName } from "@/i18n/collections";
import { getDictionary } from "@/i18n/dictionaries";
import type { Dictionary } from "@/i18n/en";
import { fmt } from "@/i18n/format";
import { availableCollections } from "@/lib/collections";
import { collectionHandles as h, collectionHref, consultationHref, contact, menuCollections, social } from "@/lib/site";
import { Logo } from "./Logo";
import { CurrencySelector, LanguageSelector } from "./Preferences";
import { SubscribeForm } from "./SubscribeForm";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe";
const footerLink = `inline-flex py-1 text-small uppercase tracking-button text-cream transition-colors hover:text-taupe ${focusRing}`;
/** The email stays lowercase (easier to read and copy). */
const emailLink = `inline-flex py-1 text-small break-all text-cream transition-colors hover:text-taupe ${focusRing}`;
const legalLink = `text-small text-cream transition-colors hover:text-taupe ${focusRing}`;
const eyebrow = "text-eyebrow font-medium uppercase tracking-eyebrow text-cream";

/** Brand collections (by their "Collection: X" name) and category collections of the shop columns. */
const brandCollections = [h.ristic, h.heartsCrossing];
const categoryCollections = [h.newArrivals, h.statementRings, h.bands, h.traditional];

/** Current year, cached so the footer stays static (refreshed daily). */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

/** A link column: a navigation landmark named by its visible h2. */
function Column({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <nav aria-labelledby={id}>
      <h2 id={id} className="font-serif text-h4 text-cream">
        {title}
      </h2>
      <ul className="mt-5 space-y-1">{children}</ul>
    </nav>
  );
}

/** One item of the services band: thin icon, eyebrow title and a serif line; the whole item is a link. */
function Service({ icon, title, children, href, external, newTab }: {
  icon: IconName;
  title: string;
  children: ReactNode;
  href: string;
  external?: boolean;
  newTab: string;
}) {
  const content = (
    <>
      <Icon name={icon} className="size-6 text-taupe transition-colors group-hover:text-cream" />
      <span>
        <span className={`block ${eyebrow}`}>{title}</span>
        <span className="mt-2 block font-serif text-body text-cream">{children}</span>
        {external ? <span className="sr-only"> {newTab}</span> : null}
      </span>
    </>
  );
  const className = `group flex h-full items-start gap-4 py-2 transition-colors ${focusRing}`;
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {content}
    </a>
  ) : (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}

/** Name of a shop collection, as the rest of the site shows it. */
function shopLabel(handle: string, nav: Dictionary["nav"]) {
  return collectionName(handle, menuCollections.find((c) => c.handle === handle)?.label ?? handle, nav);
}

/**
 * Global footer (Roberto Coin structure): services band, newsletter with four link columns,
 * brand row with social icons, and the legal bar with the language and currency selector.
 * The shop columns list only collections with published products; without Shopify they show
 * "Shop All" alone.
 */
export async function Footer() {
  const [{ footer: t, common, nav }, available] = await Promise.all([
    getDictionary(),
    availableCollections([...brandCollections, ...categoryCollections]),
  ]);
  const brands = brandCollections.filter((handle) => available.has(handle));
  const categories = categoryCollections.filter((handle) => available.has(handle));
  const networks = [
    { name: "Instagram", href: social.instagram, icon: "instagram" },
    { name: "Facebook", href: social.facebook, icon: "facebook" },
    { name: "TikTok", href: social.tiktok, icon: "tiktok" },
  ] as const;

  return (
    <footer data-tone="brand" className="bg-brand text-cream">
      {/* 1. Services */}
      <div className="border-b border-taupe">
        <Container as="ul" aria-label={t.servicesLabel} className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          <li>
            <Service icon="calendar" title={t.services.consultation.title} href={consultationHref} newTab={t.newTab}>
              {t.services.consultation.text}
            </Service>
          </li>
          <li>
            <Service icon="handcrafted" title={t.services.handcrafted.title} href="/about" newTab={t.newTab}>
              {t.services.handcrafted.text}
            </Service>
          </li>
          <li>
            <Service icon="pin" title={t.services.visitStudio.title} href={contact.mapsHref} external newTab={t.newTab}>
              <address className="not-italic">
                {contact.address.street}, {contact.address.city}.
              </address>
            </Service>
          </li>
          <li>
            <Service icon="chat" title={t.services.clientCare.title} href="/contact" newTab={t.newTab}>
              {t.services.clientCare.text}
            </Service>
          </li>
        </Container>
      </div>

      {/* 2. Newsletter and link columns */}
      <Container className="grid gap-12 py-14 lg:grid-cols-12 lg:gap-10">
        <section aria-labelledby="footer-newsletter" className="lg:col-span-4">
          <h2 id="footer-newsletter" className={eyebrow}>
            {t.newsletter}
          </h2>
          <p className="mt-3 font-serif text-body text-cream">{t.newsletterText}</p>
          <div className="mt-6">
            <SubscribeForm />
          </div>
        </section>

        <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4 lg:gap-8">
          <Column id="footer-discover" title={t.discover}>
            <li>
              <Link href="/about" className={footerLink}>
                {nav.about}
              </Link>
            </li>
            <li>
              <Link href="/custom-jewelry" className={footerLink}>
                {nav.customJewelry}
              </Link>
            </li>
            <li>
              <Link href={consultationHref} className={footerLink}>
                {common.bookConsultation}
              </Link>
            </li>
            <li>
              <Link href="/about#faqs" className={footerLink}>
                {t.faqs}
              </Link>
            </li>
          </Column>

          <Column id="footer-care" title={t.clientCare}>
            <li>
              <address className="not-italic">
                <a href={contact.phoneHref} className={footerLink}>
                  {contact.phoneDisplay}
                </a>
                <br />
                <a href={`mailto:${contact.email}`} className={emailLink}>
                  {contact.email}
                </a>
              </address>
            </li>
            <li>
              <Link href="/contact" className={footerLink}>
                {nav.contact}
              </Link>
            </li>
            <li>
              <Link href="/legals#shipping" className={footerLink}>
                {t.shipping}
              </Link>
            </li>
            <li>
              <Link href="/legals#returns" className={footerLink}>
                {t.returns}
              </Link>
            </li>
            <li>
              <Link href="/legals#repairs" className={footerLink}>
                {t.repairs}
              </Link>
            </li>
            <li>
              <Link href="/wishlist" className={footerLink}>
                {t.wishlist}
              </Link>
            </li>
          </Column>

          <Column id="footer-collections" title={t.shopByCollection}>
            <li>
              <Link href="/collections" className={footerLink}>
                {common.shopAll}
              </Link>
            </li>
            {brands.map((handle) => (
              <li key={handle}>
                <Link href={collectionHref(handle)} className={footerLink}>
                  {shopLabel(handle, nav)}
                </Link>
              </li>
            ))}
          </Column>

          {categories.length ? (
            <Column id="footer-categories" title={t.shopByCategory}>
              {categories.map((handle) => (
                <li key={handle}>
                  <Link href={collectionHref(handle)} className={footerLink}>
                    {shopLabel(handle, nav)}
                  </Link>
                </li>
              ))}
            </Column>
          ) : null}
        </div>
      </Container>

      {/* 3. Brand row */}
      <div className="border-t border-taupe">
        <Container className="flex flex-col items-center gap-6 py-8 md:flex-row md:justify-between">
          <Logo tone="light" className="w-48 md:w-56" />
          <ul aria-label={t.social} className="-mx-2.5 flex items-center gap-2">
            {networks.map((network) => (
              <li key={network.name}>
                <a
                  href={network.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${fmt(t.socialLink, { network: network.name })} ${t.newTab}`}
                  className={`inline-flex size-11 items-center justify-center text-cream transition-colors hover:text-taupe ${focusRing}`}
                >
                  <Icon name={network.icon} className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </div>

      {/* 4. Legal bar */}
      <div className="border-t border-taupe">
        <Container className="flex flex-col items-center gap-4 py-6 text-center text-small lg:flex-row lg:gap-8 lg:text-left">
          {/* Language and currency: centered side by side above everything on mobile, at the right end from lg up */}
          <div className="flex items-center gap-6 lg:order-last">
            <LanguageSelector placement="up" anchor="left-0 lg:right-0 lg:left-auto" className="text-cream hover:text-taupe" />
            <CurrencySelector placement="up" anchor="right-0" className="text-cream hover:text-taupe" />
          </div>
          <p>
            © <CurrentYear /> {t.rights}
          </p>
          <ul aria-label={t.legal} className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 lg:ml-auto">
            <li>
              <Link href="/legals#privacy" className={legalLink}>
                {t.privacyPolicy}
              </Link>
            </li>
            <li>
              <Link href="/legals#terms" className={legalLink}>
                {t.terms}
              </Link>
            </li>
            <li>
              <Image src="/images/brand/designed-by-scndal-white.svg" alt={common.designedBy} width={1746} height={208} className="h-auto w-36" />
            </li>
          </ul>
        </Container>
      </div>
    </footer>
  );
}
