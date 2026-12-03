import type { Metadata } from "next";
import { Arimo, Cormorant_Unicase } from "next/font/google";
import { siteUrl } from "@/lib/site";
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
    default: "Lalo Stylings",
    template: "%s | Lalo Stylings",
  },
  description: "Custom fine jewelry, handcrafted in Los Angeles.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${arimo.variable} ${cormorantUnicase.variable}`}>
      <body>{children}</body>
    </html>
  );
}
