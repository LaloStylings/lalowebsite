"use client";

import { useEffect } from "react";
import { Button, Container, Heading, Section } from "@/components/ui";

/** Shown when a page fails at runtime (for example, Shopify is unreachable). */
export default function SiteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main">
      <Section>
        <Container className="text-center">
          <Heading level={1} size="h2">
            We’ll be right back
          </Heading>
          <p className="mx-auto mt-6 max-w-md text-ink-muted">
            This page could not load right now. Please try again in a moment, or call us at (213) 431-3250.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button onClick={reset}>Try again</Button>
            <Button href="/" variant="secondary">
              Go to the homepage
            </Button>
          </div>
        </Container>
      </Section>
    </main>
  );
}
