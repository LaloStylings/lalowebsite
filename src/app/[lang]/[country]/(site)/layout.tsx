import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WelcomePopup } from "@/components/marketing/WelcomePopup";
import { getDictionary } from "@/i18n/dictionaries";

/** Pages with the global header and footer. */
export default async function SiteLayout({ children }: LayoutProps<"/[lang]/[country]">) {
  const { common } = await getDictionary();
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-brand focus:px-4 focus:py-3 focus:text-cream"
      >
        {common.skipToContent}
      </a>
      <Header />
      {/* The header is fixed: anchors (#faqs, #main...) stop below its compact height (64px + border). */}
      <div className="contents [&_[id]]:scroll-mt-[calc(4rem+1px)]">{children}</div>
      <Footer />
      <WelcomePopup />
    </>
  );
}
