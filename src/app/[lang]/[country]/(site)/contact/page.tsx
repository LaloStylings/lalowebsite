import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { Button, Container, Eyebrow, Heading, Icon, Section } from "@/components/ui";
import { dictionaryFor, getDictionary, getLocale } from "@/i18n/dictionaries";
import { alternates } from "@/i18n/metadata";
import { consultationHref, contact } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { meta } = dictionaryFor(locale);
  return { title: meta.contact.title, description: meta.contact.description, alternates: alternates(locale, "/contact") };
}

const item = "flex items-start gap-3 text-ink transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe";

export default async function ContactPage() {
  const { contact: t, common } = await getDictionary();
  return (
    <main id="main">
      <Section>
        <Container className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <Heading level={1} className="mt-4">
              {t.title}
            </Heading>
            <p className="mt-6 text-ink-muted">
              {t.intro}
            </p>
            <address className="mt-10 space-y-4 not-italic">
              <a href={contact.phoneHref} className={item}>
                <Icon name="phone" className="mt-0.5" />
                {contact.phoneDisplay}
              </a>
              <a href={`mailto:${contact.email}`} className={item}>
                <Icon name="mail" className="mt-0.5" />
                {contact.email}
              </a>
              <a href={contact.mapsHref} target="_blank" rel="noopener noreferrer" className={item}>
                <Icon name="pin" className="mt-0.5" />
                <span>
                  {contact.address.street}
                  <br />
                  {contact.address.city}, {contact.address.region} {contact.address.postalCode}
                </span>
              </a>
            </address>
            <Button href={consultationHref} variant="secondary" className="mt-10">
              {common.bookConsultation}
            </Button>
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </Container>
      </Section>
    </main>
  );
}
