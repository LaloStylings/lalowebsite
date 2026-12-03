import type { Metadata } from "next";
import { CartContents } from "@/components/cart/CartContents";
import { Container, Heading, Section } from "@/components/ui";
import { dictionaryFor, getDictionary, getLocale } from "@/i18n/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = dictionaryFor(await getLocale());
  return { title: meta.cart.title, robots: { index: false, follow: true } };
}

/** Full-page cart: same contents as the cart drawer. */
export default async function CartPage() {
  const { cart } = await getDictionary();
  return (
    <main id="main">
      <Section>
        <Container>
          <div className="mx-auto max-w-3xl">
            <Heading level={1} size="h2">
              {cart.title}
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
