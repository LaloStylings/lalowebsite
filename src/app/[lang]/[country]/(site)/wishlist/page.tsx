import type { Metadata } from "next";
import { WishlistView } from "@/components/wishlist/WishlistView";
import { dictionaryFor, getLocale } from "@/i18n/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = dictionaryFor(await getLocale());
  return { title: meta.wishlist.title, robots: { index: false, follow: true } };
}

/** Wishlist saved in this browser (or shared with ?items=handle1,handle2). */
export default function WishlistPage() {
  return (
    <main id="main">
      <WishlistView />
    </main>
  );
}
