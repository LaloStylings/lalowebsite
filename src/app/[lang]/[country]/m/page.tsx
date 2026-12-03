import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/client";
import { Logo } from "@/components/layout/Logo";
import { Container, Divider, Heading } from "@/components/ui";
import { dictionaryFor, getDictionary, getLocale, href } from "@/i18n/dictionaries";
import { alternates } from "@/i18n/metadata";
import { withFallback } from "@/lib/collections";
import { getProducts } from "@/lib/shopify";
import { social } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { meta } = dictionaryFor(locale);
  return { title: meta.social.title, description: meta.social.description, alternates: alternates(locale, "/m") };
}

/** Link-in-bio page (no site header/footer): logo, newest pieces as a photo grid, and social links. */
export default async function SocialPage() {
  const { social: t } = await getDictionary();
  const products = await withFallback(() => getProducts({ first: 21 }), [], "social newest pieces");
  const links = [
    { label: "Facebook", href: social.facebook },
    { label: "TikTok", href: social.tiktok },
    { label: "Instagram", href: social.instagram },
    { label: t.website, href: await href("/") },
  ];

  return (
    <div data-tone="brand" className="min-h-dvh bg-brand pb-28 text-cream">
      <main id="main">
        <Container className="flex flex-col items-center pt-12">
          <Link href="/" className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-taupe">
            <Logo tone="light" className="w-64 md:w-96" priority />
          </Link>
          <Divider className="mt-16" />
          <Heading level={1} size="h3" className="mt-10 text-center">
            {t.title}
          </Heading>
          {products.length > 0 ? (
            <ul className="mt-10 grid w-full grid-cols-2 gap-3 md:grid-cols-3 md:gap-6">
              {products.map((product) =>
                product.featuredImage ? (
                  <li key={product.id}>
                    <Link
                      href={`/products/${product.handle}`}
                      className="relative block aspect-square overflow-hidden bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe"
                    >
                      <Image
                        src={product.featuredImage.url}
                        alt={product.featuredImage.altText ?? product.title}
                        fill
                        sizes="(min-width: 768px) 33vw, 50vw"
                        className="object-cover"
                      />
                    </Link>
                  </li>
                ) : null,
              )}
            </ul>
          ) : null}
        </Container>
      </main>
      <nav aria-label={t.follow} className="fixed inset-x-0 bottom-0 border-t border-taupe bg-brand">
        <ul className="mx-auto flex max-w-content justify-around px-gutter py-4">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="text-button font-medium uppercase tracking-button text-cream transition-colors hover:text-taupe focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-taupe"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
