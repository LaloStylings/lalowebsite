import "server-only";
import { withFallback } from "@/lib/collections";
import { today } from "@/lib/season";
import { getGiftGuides, type GiftGuideCollection, type ShopContext } from "@/lib/shopify";

export type GiftGuide = GiftGuideCollection;

/**
 * A guide is active when today (studio time, Los Angeles) is between its start and end dates,
 * both inclusive, and it has at least one published product. Without both dates it is not active.
 */
export const isGuideActive = (guide: GiftGuide, day: string) =>
  guide.hasProducts && guide.start !== null && guide.end !== null && guide.start <= day && day <= guide.end;

/**
 * Active gift guides, in the order of their start date (then title). Both the guide list and
 * the date are cached for an hour, so a change in Shopify shows within an hour at most.
 * Without Shopify (or if it fails) there are none.
 */
export async function activeGiftGuides(ctx?: ShopContext): Promise<GiftGuide[]> {
  const [guides, day] = await Promise.all([withFallback(() => getGiftGuides(ctx), [], "gift guides"), today()]);
  return guides
    .filter((guide) => isGuideActive(guide, day))
    .sort((a, b) => (a.start ?? "").localeCompare(b.start ?? "") || a.title.localeCompare(b.title));
}

/** The active guide with this slug, or null (inactive, expired or missing). */
export async function activeGiftGuide(slug: string, ctx?: ShopContext): Promise<GiftGuide | null> {
  return (await activeGiftGuides(ctx)).find((guide) => guide.slug === slug) ?? null;
}
