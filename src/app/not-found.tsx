import type { Metadata } from "next";
import { Button, Container, Heading, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main id="main">
      <Section>
        <Container className="text-center">
          <Heading level={1} size="h2">
            Page not found
          </Heading>
          <p className="mx-auto mt-6 max-w-md text-ink-muted">The page you are looking for has moved or no longer exists.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button href="/collections">Shop All Jewelry</Button>
            <Button href="/" variant="secondary">
              Go to the homepage
            </Button>
          </div>
        </Container>
      </Section>
    </main>
  );
}
