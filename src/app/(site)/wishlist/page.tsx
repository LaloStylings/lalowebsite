import type { Metadata } from "next";
import { Container, Heading, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Wishlist",
  robots: { index: false, follow: true },
};

// TODO: store wishlist items (e.g. per customer in Shopify or in the browser) once accounts exist.
export default function WishlistPage() {
  return (
    <main id="main">
      <Section>
        <Container>
          <Heading level={1} size="h2">
            My wishlist
          </Heading>
          <table className="mt-10 w-full text-left text-small">
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="py-3 pr-6 font-medium">
                  Product name
                </th>
                <th scope="col" className="py-3 pr-6 font-medium">
                  Unit price
                </th>
                <th scope="col" className="py-3 font-medium">
                  Stock status
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-line">
                <td colSpan={3} className="py-8 text-center text-ink-muted">
                  No products added to the wishlist
                </td>
              </tr>
            </tbody>
          </table>
        </Container>
      </Section>
    </main>
  );
}
