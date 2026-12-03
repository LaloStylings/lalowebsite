import type { Metadata } from "next";
import { Logo } from "@/components/layout/Logo";
import { Button, Container, Heading, Section } from "@/components/ui";
import { dictionaryFor, getDictionary, getLocale } from "@/i18n/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = dictionaryFor(await getLocale());
  return { title: meta.notFound.title };
}

export default async function NotFound() {
  const { notFound: t, common } = await getDictionary();
  return (
    <main id="main">
      {/* The 404 of a nested root layout ignores generateMetadata: React places this <title> in <head>. */}
      <title>{`${t.title} | Lalo Stylings`}</title>
      <Section>
        <Container className="text-center">
          <Logo className="mx-auto w-56" />
          <Heading level={1} size="h2" className="mt-12">
            {t.title}
          </Heading>
          <p className="mx-auto mt-6 max-w-md text-ink-muted">{t.text}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button href="/collections">{common.shopAllJewelry}</Button>
            <Button href="/" variant="secondary">
              {common.goHome}
            </Button>
          </div>
        </Container>
      </Section>
    </main>
  );
}
