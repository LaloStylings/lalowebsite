import type { Metadata } from "next";
import { AccountForms } from "@/components/sections/account/AccountForms";
import { Container, Heading, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Login / Register",
  robots: { index: false, follow: true },
};

export default function LoginRegisterPage() {
  return (
    <main id="main">
      <Section>
        <Container>
          <div className="mx-auto max-w-xl">
          <Heading level={1} size="h1" className="mb-10 text-center">
            LOGIN NOW
          </Heading>
          <AccountForms variant="page" />
          </div>
        </Container>
      </Section>
    </main>
  );
}
