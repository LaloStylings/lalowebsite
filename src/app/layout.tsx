import type { Metadata } from "next";
import { Arimo, Cormorant_Unicase } from "next/font/google";
import { CartProvider } from "@/components/cart/CartProvider";
import { announcementScript } from "@/components/layout/announcement";
import { GoogleTagManager, GoogleTagManagerNoScript } from "@/components/seo/Analytics";
import { JsonLd } from "@/components/seo/JsonLd";
import { contact, siteUrl, social } from "@/lib/site";
import "./globals.css";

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

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Lalo Stylings | Fine Jewelry Handcrafted in Los Angeles",
    template: "%s | Lalo Stylings",
  },
  description: "Fine jewelry and custom engagement rings, handcrafted by master jewelers in Los Angeles.",
  openGraph: {
    type: "website",
    siteName: "Lalo Stylings",
    locale: "en_US",
    images: [{ url: "/images/brand/og-default.png", width: 1200, height: 630, alt: "Lalo Stylings" }],
  },
  twitter: { card: "summary_large_image" },
};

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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the inline script may set data-announcement on <html> before React hydrates.
    <html lang="en" className={`${arimo.variable} ${cormorantUnicase.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: announcementScript }} />
      </head>
      <body>
        <GoogleTagManagerNoScript />
        <JsonLd data={jewelryStore} />
        <CartProvider>{children}</CartProvider>
        <GoogleTagManager />
      </body>
    </html>
  );
}
