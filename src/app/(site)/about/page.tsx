import type { Metadata } from "next";
import { AboutBanner, AboutFaq, AboutImageBanner, AboutStatement } from "@/components/sections/about/AboutSections";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <main id="main">
      <AboutBanner />
      <AboutStatement />
      <AboutImageBanner />
      <AboutFaq />
    </main>
  );
}
