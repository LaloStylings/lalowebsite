import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

/** Pages with the global header and footer. */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-brand focus:px-4 focus:py-3 focus:text-cream"
      >
        Skip to content
      </a>
      <Header />
      {children}
      <Footer />
    </>
  );
}
