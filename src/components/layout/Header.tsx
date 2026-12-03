import Link from "next/link";
import { Container, Icon } from "@/components/ui";
import { filterNav, mainNav, navCollectionHandles, type NavLink } from "@/lib/site";
import { availableCollections } from "@/lib/collections";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

const navLinkBase =
  "items-center gap-1 py-2 text-button font-medium uppercase tracking-button text-ink transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-taupe";
const navLink = `inline-flex ${navLinkBase}`;

function DesktopItem({ item }: { item: NavLink }) {
  if (!item.children) {
    return (
      <li>
        <Link href={item.href} className={navLink}>
          {item.label}
        </Link>
      </li>
    );
  }
  return (
    <li className="group relative">
      <button type="button" aria-haspopup="true" className={navLink}>
        {item.label}
        <Icon name="chevron-down" className="size-4" />
      </button>
      <ul className="invisible absolute top-full left-1/2 z-20 min-w-48 -translate-x-1/2 border border-line bg-white py-2 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
        {item.children.map((child) => (
          <li key={child.href}>
            <Link
              href={child.href}
              className="block px-5 py-3 text-small text-ink transition-colors hover:bg-cream hover:text-brand focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-taupe"
            >
              {child.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}

const iconLink =
  "relative inline-flex size-control items-center justify-center text-ink transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-taupe";

/** Global header: logo centered, account links on the right, main menu below (hamburger on mobile). */
export async function Header() {
  const available = await availableCollections(navCollectionHandles);
  const nav = filterNav(mainNav, available);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <Container className="grid h-20 grid-cols-3 items-center">
        <div className="lg:invisible">
          <MobileMenu items={nav} />
        </div>
        <Link
          href="/"
          className="justify-self-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-taupe"
        >
          <Logo className="w-24" priority />
        </Link>
        <div className="flex items-center justify-end gap-1">
          <Link href="/my-account" className={`${navLinkBase} mr-3 hidden gap-2 lg:inline-flex`}>
            <Icon name="user" className="size-4" />
            Login / Register
          </Link>
          <Link href="/my-account" className={`${iconLink} lg:hidden`}>
            <Icon name="user" label="Login / Register" />
          </Link>
          <Link href="/wishlist" className={iconLink}>
            <Icon name="heart" label="Wishlist" />
          </Link>
          <Link href="/cart" className={iconLink}>
            <Icon name="bag" label="Cart, 0 items" />
            {/* TODO: show the real item count once the cart is connected to Shopify. */}
            <span
              aria-hidden="true"
              className="absolute top-2 right-1 inline-flex size-4 items-center justify-center bg-brand text-eyebrow text-cream"
            >
              0
            </span>
          </Link>
        </div>
      </Container>
      {nav.length > 0 ? (
        <nav aria-label="Main" className="hidden border-t border-line lg:block">
          <ul className="flex items-center justify-center gap-10 py-2">
            {nav.map((item) => (
              <DesktopItem key={item.label} item={item} />
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
