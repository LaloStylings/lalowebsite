import { Heading } from "@/components/ui";
import { cx } from "@/lib/cx";
import { BackgroundVideo } from "../shared/BackgroundVideo";

export type CollectionStory = {
  key: "ristic" | "hearts-crossing";
};

function RisticPanel() {
  return (
    <div data-tone="brand" className="relative flex aspect-2/3 items-end overflow-hidden p-6 text-cream md:aspect-square md:p-16">
      <BackgroundVideo src="/video/home-ristic.mp4" poster="/images/home/home-ristic-poster.jpg" />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-ink/70 to-transparent" />
      <div className="relative max-w-md">
        <p className="font-display text-h3 tracking-heading">Born from Nature’s Rhythm</p>
        <Heading level={3} size="display" className="mt-2">
          RISTIC
        </Heading>
        <p className="mt-4 max-w-xs">
          Inspired by the raw power of nature, Ristic celebrates organic creation—unpredictable, unrepeatable, alive.
        </p>
      </div>
    </div>
  );
}

function HeartsCrossingPanel() {
  return (
    <div
      data-tone="brand"
      className="relative flex aspect-2/3 flex-col items-end overflow-hidden bg-brand p-6 text-right text-cream md:aspect-square md:p-16"
    >
      <BackgroundVideo src="/video/home-hearts-crossing.mp4" poster="/images/home/home-hearts-crossing-poster.jpg" />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-ink/60 to-transparent" />
      <div className="relative max-w-md">
        <Heading level={3} size="display">
          Hearts Crossing
        </Heading>
        <p className="mt-4 ml-auto max-w-xs">
          Inspired by the raw power of nature, Ristic celebrates organic creation—unpredictable, unrepeatable, alive.
        </p>
      </div>
    </div>
  );
}

/**
 * Home S7: the two collections side by side with a background video each
 * (stacked on mobile). Only collections with published products are shown.
 */
export function CollectionStories({ show, labelledBy }: { show: CollectionStory["key"][]; labelledBy: string }) {
  return (
    <section aria-labelledby={labelledBy} className="px-gutter">
      <div className={cx("grid gap-8", show.length > 1 && "md:grid-cols-2")}>
        {show.includes("ristic") ? <RisticPanel /> : null}
        {show.includes("hearts-crossing") ? <HeartsCrossingPanel /> : null}
      </div>
    </section>
  );
}
