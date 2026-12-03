import Link from "next/link";
import { CartButton } from "@/components/cart/CartButton";
import { Button, Icon } from "@/components/ui";
import { availableCollections, withFallback } from "@/lib/collections";
import { getLatestProduct } from "@/lib/shopify";
import {
  allCollectionHandles,
  availableLinks,
  collectionHandles,
  collectionHref,
  consultationHref,
  primaryNav,
  shopByStyle,
  shopCollections,
} from "@/lib/site";
import { Logo } from "./Logo";
import { MegaMenu, type FeaturedProduct } from "./MegaMenu";
import { MobileMenu } from "./MobileMenu";

const navLink =
  "inline-flex items-center gap-1 py-2 text-button font-medium uppercase tracking-button text-ink transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-taupe";

const iconButton =
  "relative inline-flex size-control items-center justify-center text-ink transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-taupe";

/** Global header: Shop (mega menu), Custom Jewelry and About · logo · search, cart and "Book a Consultation". */
export async function Header() {
  const available = await availableCollections(allCollectionHandles);
  const style = availableLinks(shopByStyle, available);
  const collections = availableLinks(shopCollections, available);

  let featured: FeaturedProduct | null = null;
  if (available.has(collectionHandles.newArrivals)) {
    const latest = await withFallback(() => getLatestProduct(collectionHandles.newArrivals), null, "mega menu product");
    if (latest) {
      featured = { title: latest.title, href: collectionHref(collectionHandles.newArrivals), image: latest.featuredImage };
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="mx-auto grid h-20 max-w-content grid-cols-3 items-center px-gutter">
        <div className="flex items-center gap-8">
          <div className="lg:hidden">
            <MobileMenu shopByStyle={style} collections={collections} primary={primaryNav} />
          </div>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              <li>
                <MegaMenu shopByStyle={style} collections={collections} featured={featured} triggerClassName={navLink} />
              </li>
              {primaryNav.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={navLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <Link href="/" className="justify-self-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-taupe">
          <Logo className="w-24" priority />
        </Link>
        <div className="flex items-center justify-end gap-1">
          <Link href="/search" className={iconButton}>
            <Icon name="search" label="Search" />
          </Link>
          <CartButton className={iconButton} />
          <div className="ml-3 hidden lg:block">
            <Button href={consultationHref} size="compact">
              Book a Consultation
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
