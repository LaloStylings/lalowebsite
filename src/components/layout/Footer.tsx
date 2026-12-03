import { cacheLife } from "next/cache";
import Image from "next/image";
import { Link } from "@/i18n/client";
import { Container, Divider, Icon } from "@/components/ui";
import { getDictionary } from "@/i18n/dictionaries";
import { consultationHref, contact, social } from "@/lib/site";
import { Logo } from "./Logo";
import { PreferencesSelector } from "./Preferences";
import { SubscribeForm } from "./SubscribeForm";

const footerLink =
  "inline-flex items-start gap-2 py-1 text-small text-cream transition-colors hover:text-taupe focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe";

function Column({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="font-display text-h4 uppercase tracking-heading text-cream">{title}</h2>
      <Divider length="short" className="mt-4 mb-5" />
      {children}
    </div>
  );
}

/** Current year, cached so the footer stays static (refreshed daily). */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

/** Global footer: newsletter, link columns, studio contact, social links and legal bar. */
export async function Footer() {
  const { footer: t, common, nav } = await getDictionary();
  return (
    <footer data-tone="brand" className="bg-brand text-cream">
      <Container className="flex flex-col gap-10 border-b border-taupe pt-16 pb-10 md:flex-row md:items-end md:justify-between">
        <div className="flex-1">
          <h2 className="font-display text-h2 uppercase tracking-heading text-cream">{t.subscribeTitle}</h2>
          <p className="mt-3 max-w-md text-small">{t.subscribeText}</p>
          <div className="mt-6">
            <SubscribeForm />
          </div>
        </div>
        <Logo tone="light" className="w-48 md:w-64" />
      </Container>

      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <Column title={t.shop}>
          <ul>
            <li>
              <Link href="/collections" className={footerLink}>
                {common.shopAll}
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
          </ul>
        </Column>

        <Column title={t.ourWorld}>
          <ul>
            <li>
              <Link href="/about" className={footerLink}>
                {nav.about}
              </Link>
            </li>
            <li>
              <Link href="/about#faqs" className={footerLink}>
                {t.faqs}
              </Link>
            </li>
            <li>
              <Link href="/contact" className={footerLink}>
                {nav.contact}
              </Link>
            </li>
          </ul>
        </Column>

        <Column title={t.information}>
          <ul>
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
              <Link href="/legals#privacy" className={footerLink}>
                {t.privacyPolicy}
              </Link>
            </li>
            <li>
              <Link href="/legals#terms" className={footerLink}>
                {t.terms}
              </Link>
            </li>
          </ul>
        </Column>

        <Column title={t.clientCare}>
          <address className="not-italic">
            <ul>
              <li>
                <a href={contact.mapsHref} target="_blank" rel="noopener noreferrer" className={`${footerLink} font-medium uppercase tracking-button`}>
                  {t.visitStudio}
                </a>
              </li>
              <li>
                <a href={contact.mapsHref} target="_blank" rel="noopener noreferrer" className={footerLink}>
                  <Icon name="pin" className="mt-0.5 size-4" />
                  <span>
                    {contact.address.street}
                    <br />
                    {contact.address.city}, {contact.address.region} {contact.address.postalCode}
                  </span>
                </a>
              </li>
              <li>
                <a href={contact.phoneHref} className={footerLink}>
                  <Icon name="phone" className="mt-0.5 size-4" />
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className={footerLink}>
                  <Icon name="mail" className="mt-0.5 size-4" />
                  {contact.email}
                </a>
              </li>
            </ul>
          </address>
          <ul className="mt-5 flex gap-5">
            <li>
              <a href={social.instagram} target="_blank" rel="noopener noreferrer" className={footerLink}>
                Instagram
              </a>
            </li>
            <li>
              <a href={social.facebook} target="_blank" rel="noopener noreferrer" className={footerLink}>
                Facebook
              </a>
            </li>
            <li>
              <a href={social.tiktok} target="_blank" rel="noopener noreferrer" className={footerLink}>
                TikTok
              </a>
            </li>
          </ul>
        </Column>
      </Container>

      <div className="border-t border-taupe">
        <Container className="flex flex-col items-center gap-4 py-6 text-center text-small sm:flex-row sm:gap-8 sm:text-left">
          {/* Centered above the copyright on mobile, at the right end from sm up */}
          <div className="sm:order-last">
            <PreferencesSelector placement="up" align="center-right" className="text-cream hover:text-taupe" />
          </div>
          <p>
            © <CurrentYear /> {t.rights}{" "}
            <Link href="/legals#privacy" className="underline decoration-1 underline-offset-4 hover:text-taupe">
              {t.privacy}
            </Link>{" "}
            ·{" "}
            <Link href="/legals#terms" className="underline decoration-1 underline-offset-4 hover:text-taupe">
              {t.termsShort}
            </Link>
          </p>
          <Image
            src="/images/brand/designed-by-scndal-white.svg"
            alt={common.designedBy}
            width={1746}
            height={208}
            className="h-auto w-40 sm:ml-auto"
          />
        </Container>
      </div>
    </footer>
  );
}
