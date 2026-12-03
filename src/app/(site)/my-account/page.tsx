import type { Metadata } from "next";
import { AccountForms } from "@/components/sections/account/AccountForms";
import { Container, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "My account",
  robots: { index: false, follow: true },
};

export default function MyAccountPage() {
  return (
    <main id="main">
      <Section>
        <Container>
          <div className="mx-auto max-w-xl">
          <h1 className="sr-only">My account</h1>
          <AccountForms variant="account" />
          </div>
        </Container>
      </Section>
    </main>
  );
}
