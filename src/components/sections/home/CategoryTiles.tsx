import Image from "next/image";
import { Link } from "@/i18n/client";
import { cx } from "@/lib/cx";

export type CategoryTile = {
  title: string;
  href: string;
  image: string;
  alt: string;
};

const columns: Record<number, string> = {
  1: "md:grid-cols-1",
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
};

/** Home S5: full-width grid of image tiles (3 columns on desktop, stacked on mobile), title at the bottom. */
export function CategoryTiles({ tiles, labelledBy }: { tiles: CategoryTile[]; labelledBy: string }) {
  return (
    <section aria-labelledby={labelledBy}>
      <ul className={cx("grid gap-0.5", columns[tiles.length])}>
        {tiles.map((tile) => (
          <li key={tile.href}>
            <Link
              href={tile.href}
              className="group relative block aspect-3/4 overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-taupe"
            >
              <Image
                src={tile.image}
                alt={tile.alt}
                fill
                sizes={`(min-width: 768px) ${Math.round(100 / tiles.length)}vw, 100vw`}
                className="object-cover transition-transform group-hover:scale-105"
              />
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-ink/60 to-transparent" />
              <span className="absolute inset-x-0 bottom-10 text-center font-display text-h3 uppercase tracking-heading text-cream">
                {tile.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
