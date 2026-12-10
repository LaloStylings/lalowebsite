import type { Metadata } from "next";
import { Arimo, Cormorant_Garamond, Cormorant_Unicase } from "next/font/google";
import { notFound } from "next/navigation";
import { CartProvider } from "@/components/cart/CartProvider";
import { announcementScript } from "@/components/layout/announcement";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { GoogleTagManager, GoogleTagManagerNoScript } from "@/components/seo/Analytics";
import { JsonLd } from "@/components/seo/JsonLd";
import { I18nProvider } from "@/i18n/client";
import { defaultCountry, hasLocale, htmlLang, isCountryCode, locales, ogLocale } from "@/i18n/config";
import { clientDictionary, dictionaryFor, getLocale } from "@/i18n/dictionaries";
import { withFallback } from "@/lib/collections";
import { getCurrencies } from "@/lib/shopify";
import { contact, siteUrl, social } from "@/lib/site";
import "../../globals.css";

// Arimo is a variable font: one file covers the 400 and 500 weights used by the system.
const arimo = Arimo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-arimo",
});

const cormorantUnicase = Cormorant_Unicase({
  subsets: ["latin"],
  weight: ["300", "400"],
  display: "swap",
  variable: "--font-cormorant-unicase",
});

// Mixed-case Cormorant for the short descriptions and prices of product cards.
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-cormorant",
});

/** Both languages, each in the default market and in every market active in Shopify (see the proxy). */
export async function generateStaticParams() {
  const currencies = await withFallback(getCurrencies, [{ currency: "USD", country: defaultCountry }], "markets static params");
  const countries = [...new Set([defaultCountry, ...currencies.map((c) => c.country)])].map((c) => c.toLowerCase());
  return locales.flatMap((lang) => countries.map((country) => ({ lang, country })));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { meta } = dictionaryFor(locale);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: meta.siteTitle, template: "%s | Lalo Stylings" },
    description: meta.siteDescription,
    openGraph: {
      type: "website",
      siteName: "Lalo Stylings",
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      images: [{ url: "/images/brand/og-default.png", width: 1200, height: 630, alt: "Lalo Stylings" }],
    },
    twitter: { card: "summary_large_image" },
  };
}

/** Business details; every value is visible in the footer and on /contact. */
const jewelryStore = {
  "@context": "https://schema.org",
  "@type": "JewelryStore",
  name: "Lalo Stylings",
  url: siteUrl,
  logo: `${siteUrl}/images/brand/logo-dark.svg`,
  image: `${siteUrl}/images/home/home-hero-2.jpg`,
  telephone: contact.phoneE164,
  email: contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: contact.address.street,
    addressLocality: contact.address.city,
    addressRegion: contact.address.region,
    postalCode: contact.address.postalCode,
    addressCountry: contact.address.country,
  },
  sameAs: [social.instagram, social.facebook, social.tiktok],
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]/[country]">) {
  const { lang, country } = await params;
  if (!hasLocale(lang) || !isCountryCode(country)) notFound();
  const locale = await getLocale();
  const currencies = await withFallback(getCurrencies, [{ currency: "USD", country: defaultCountry }], "markets");

  return (
    // suppressHydrationWarning: the inline script may set data-announcement on <html> before React hydrates.
    <html lang={htmlLang[locale]} className={`${arimo.variable} ${cormorantUnicase.variable} ${cormorant.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: announcementScript }} />
      </head>
      <body>
        <GoogleTagManagerNoScript />
        <JsonLd data={jewelryStore} />
        <I18nProvider locale={locale} dict={clientDictionary(locale)} currencies={currencies} country={country.toUpperCase()}>
          <CartProvider>{children}</CartProvider>
        </I18nProvider>
        <SmoothScroll />
        <GoogleTagManager />
      </body>
    </html>
  );
}
