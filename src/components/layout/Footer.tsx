import Image from "next/image";
import Link from "next/link";
import { Container, Divider, Icon } from "@/components/ui";
import { contact, social } from "@/lib/site";
import { Logo } from "./Logo";
import { SubscribeForm } from "./SubscribeForm";

const footerLink =
  "inline-flex items-center gap-2 py-1 text-small text-cream transition-colors hover:text-taupe focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe";

const columnTitle = "font-display text-h4 uppercase tracking-heading text-cream";

function Column({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className={columnTitle}>{title}</h2>
      <Divider length="short" className="mt-4 mb-5" />
      {children}
    </div>
  );
}

/** Global footer: newsletter, link columns, contact, social and legal bar (same content as the current site). */
export function Footer() {
  return (
    <footer data-tone="brand" className="bg-brand text-cream">
      <Container className="flex flex-col gap-10 border-b border-taupe pt-16 pb-10 md:flex-row md:items-end md:justify-between">
        <div className="flex-1">
          <h2 className="font-display text-h2 uppercase tracking-heading text-cream">Subscribe now</h2>
          <div className="mt-6">
            <SubscribeForm />
          </div>
        </div>
        <Logo tone="light" className="w-24 md:w-36" />
      </Container>

      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <Column title="Our world">
          <ul>
            <li>
              <Link href="/about" className={footerLink}>
                About
              </Link>
            </li>
            <li>
              <Link href="/about#faqs" className={footerLink}>
                FAQS
              </Link>
            </li>
          </ul>
        </Column>

        <Column title="Information">
          <ul>
            <li>
              <Link href="/legals" className={footerLink}>
                Legal &amp; Policies
              </Link>
            </li>
            <li>
              <Link href="/legals#shipping" className={footerLink}>
                Shipping
              </Link>
            </li>
            <li>
              <Link href="/legals#Returns" className={footerLink}>
                Returns
              </Link>
            </li>
            <li>
              <Link href="/legals#privacy" className={footerLink}>
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/legals#repairs" className={footerLink}>
                Repairs
              </Link>
            </li>
          </ul>
        </Column>

        <Column title="Client care">
          <ul>
            {/* No WhatsApp link exists on the current site; kept as text until there is a number for it. */}
            <li className={footerLink}>
              <Icon name="chevron-right" className="size-4" />
              Send Whatsapp
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className={footerLink}>
                <Icon name="chevron-right" className="size-4" />
                Send an Email
              </a>
            </li>
            <li>
              <a href={contact.phoneHref} className={footerLink}>
                <Icon name="chevron-right" className="size-4" />
                Call Us
              </a>
            </li>
          </ul>
          <Divider className="my-5" />
          <a href={contact.phoneHref} className={`${footerLink} items-start`}>
            <Icon name="phone" className="mt-1" />
            <span>
              Support
              <br />
              {contact.phoneDisplay}
            </span>
          </a>
        </Column>

        <Column title="Follow us" className="lg:justify-self-end">
          <ul>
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
        <Container className="flex flex-col gap-4 py-6 text-small sm:flex-row sm:items-center sm:justify-between">
          <p>© 2024 LaloStylings All rights reserved. Privacy Policy / Legal Notice</p>
          <Image
            src="/images/brand/designed-by-scndal-white.svg"
            alt="Designed by SCNDAL"
            width={1746}
            height={208}
            className="h-auto w-40"
          />
        </Container>
      </div>
    </footer>
  );
}
