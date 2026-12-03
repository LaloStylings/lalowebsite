import type { Metadata } from "next";
import { Button, Container, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Cart",
  robots: { index: false, follow: true },
};

// TODO: list the Shopify cart lines (Storefront Cart API) once the cart is built.
export default function CartPage() {
  return (
    <main id="main">
      <Section>
        <Container>
          <h1 className="sr-only">Cart</h1>
          <p>Your cart is currently empty.</p>
          <Button href="/collections" className="mt-8">
            Return to shop
          </Button>
        </Container>
      </Section>
    </main>
  );
}
