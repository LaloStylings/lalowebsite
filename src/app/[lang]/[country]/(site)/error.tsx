"use client";

import { useEffect } from "react";
import { Button, Container, Heading, Section } from "@/components/ui";
import { useI18n } from "@/i18n/client";

/** Shown when a page fails at runtime (for example, Shopify is unreachable). */
export default function SiteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { dict } = useI18n();
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main">
      <Section>
        <Container className="text-center">
          <Heading level={1} size="h2">
            {dict.error.title}
          </Heading>
          <p className="mx-auto mt-6 max-w-md text-ink-muted">
            {dict.error.text}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button onClick={reset}>{dict.error.retry}</Button>
            <Button href="/" variant="secondary">
              {dict.common.goHome}
            </Button>
          </div>
        </Container>
      </Section>
    </main>
  );
}
