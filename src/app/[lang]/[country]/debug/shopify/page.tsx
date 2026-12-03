import type { Metadata } from "next";
import Image from "next/image";
import { Container, Divider, Eyebrow, Heading, Section } from "@/components/ui";
import {
  countCollectionProducts,
  formatPrice,
  getCollections,
  getProducts,
  isShopifyConfigured,
  SHOPIFY_API_VERSION,
  type CollectionSummary,
  type ProductSummary,
} from "@/lib/shopify";

// Temporary page to verify the Shopify connection in production. Delete when no longer needed.

export const metadata: Metadata = {
  title: "Shopify debug",
  robots: { index: false, follow: false },
};

type Result<T> = { ok: true; value: T } | { ok: false; error: string };

async function attempt<T>(fn: () => Promise<T>): Promise<Result<T>> {
  try {
    return { ok: true, value: await fn() };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : String(error) };
  }
}

function ErrorNote({ message }: { message: string }) {
  return (
    <p role="alert" className="border border-brand p-4 text-small">
      Error: {message}
    </p>
  );
}

export default async function ShopifyDebugPage() {
  const configured = isShopifyConfigured();

  const [collections, products] = await Promise.all([
    attempt(async () => {
      const list = await getCollections();
      const counts = await Promise.all(list.map((c) => countCollectionProducts(c.handle)));
      return list.map((c, i): CollectionSummary & { count: number } => ({ ...c, count: counts[i] }));
    }),
    attempt<ProductSummary[]>(() => getProducts({ first: 12 })),
  ]);

  return (
    <main>
      <Section tone="brand">
        <Container>
          <Eyebrow>Página temporal de verificación</Eyebrow>
          <Heading level={1} className="mt-4">
            Shopify
          </Heading>
          <dl className="mt-8 grid gap-2 text-small">
            <div className="flex gap-3">
              <dt className="font-medium">Configurado:</dt>
              <dd>{configured ? "Sí" : "No (faltan SHOPIFY_STORE_DOMAIN o SHOPIFY_STOREFRONT_PRIVATE_TOKEN)"}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="font-medium">Versión de API:</dt>
              <dd>{SHOPIFY_API_VERSION}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="font-medium">Caché:</dt>
              <dd>1 hora, generado al compilar o al revalidar</dd>
            </div>
          </dl>
        </Container>
      </Section>

      <Section>
        <Container>
          <Heading level={2} size="h3">
            Colecciones
          </Heading>
          <Divider className="mt-6 mb-8" />
          {!collections.ok ? (
            <ErrorNote message={collections.error} />
          ) : collections.value.length === 0 ? (
            <p className="text-ink-muted">Sin colecciones.</p>
          ) : (
            <table className="w-full text-left text-small">
              <thead>
                <tr className="border-b border-line">
                  <th className="py-3 pr-6 font-medium">Colección</th>
                  <th className="py-3 pr-6 font-medium">Handle</th>
                  <th className="py-3 font-medium">Productos</th>
                </tr>
              </thead>
              <tbody>
                {collections.value.map((c) => (
                  <tr key={c.id} className="border-b border-line">
                    <td className="py-3 pr-6">{c.title}</td>
                    <td className="py-3 pr-6 text-ink-muted">{c.handle}</td>
                    <td className="py-3">{c.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Container>
      </Section>

      <Section tone="cream">
        <Container>
          <Heading level={2} size="h3">
            Primeros 12 productos
          </Heading>
          <Divider className="mt-6 mb-8" />
          {!products.ok ? (
            <ErrorNote message={products.error} />
          ) : products.value.length === 0 ? (
            <p className="text-ink-muted">Sin productos.</p>
          ) : (
            <ul className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
              {products.value.map((p) => (
                <li key={p.id} className="bg-white">
                  {p.featuredImage ? (
                    <Image
                      src={p.featuredImage.url}
                      alt={p.featuredImage.altText ?? p.title}
                      width={600}
                      height={600}
                      sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                      className="aspect-square w-full object-cover"
                    />
                  ) : (
                    <div className="flex aspect-square items-center justify-center text-small text-ink-muted">
                      Sin foto
                    </div>
                  )}
                  <div className="p-4">
                    <p className="font-medium">{p.title}</p>
                    <p className="text-small">{formatPrice(p.priceRange.minVariantPrice)}</p>
                    <p className="text-small text-ink-muted">
                      {p.variantCount} {p.variantCount === 1 ? "variante" : "variantes"}
                      {p.availableForSale ? "" : " · agotado"}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </Section>
    </main>
  );
}
