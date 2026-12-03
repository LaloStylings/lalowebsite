import type { ElementType, HTMLAttributes } from "react";
import { cx } from "@/lib/cx";

export type SectionTone = "white" | "cream" | "brand";

const tones: Record<SectionTone, string> = {
  white: "bg-white text-ink",
  cream: "bg-cream text-ink",
  brand: "bg-brand text-cream",
};

type SectionProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  tone?: SectionTone;
  /** Removes the vertical rhythm, e.g. for full-bleed media sections. */
  flush?: boolean;
};

/**
 * Page section: applies the background tone and the vertical rhythm (80px / 128px).
 * Exposes `data-tone` so Heading, Eyebrow and Divider can adapt their colors inside it.
 */
export function Section({ as: Tag = "section", tone = "white", flush = false, className, ...props }: SectionProps) {
  return (
    <Tag data-tone={tone} className={cx(tones[tone], !flush && "py-section", className)} {...props} />
  );
}
