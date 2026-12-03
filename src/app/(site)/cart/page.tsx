import type { Metadata } from "next";
import { CartContents } from "@/components/cart/CartContents";
import { Container, Heading, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Your Cart",
  robots: { index: false, follow: true },
};

/** Full-page cart: same contents as the cart drawer. */
export default function CartPage() {
  return (
    <main id="main">
      <Section>
        <Container>
          <div className="mx-auto max-w-3xl">
            <Heading level={1} size="h2">
              Your Cart
            </Heading>
            <div className="mt-10">
              <CartContents layout="page" />
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
