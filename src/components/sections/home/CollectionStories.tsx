import { Button, Heading } from "@/components/ui";
import { cx } from "@/lib/cx";
import { BackgroundVideo } from "../shared/BackgroundVideo";

export type CollectionStoryKey = "ristic" | "hearts-crossing";

type Story = {
  video: string;
  poster: string;
  title: string;
  kicker?: string;
  text: string;
  /** Where the copy sits on the panel, as on the original site. */
  align: "bottom-left" | "top-right";
};

const stories: Record<CollectionStoryKey, Story> = {
  ristic: {
    video: "/video/home-ristic.mp4",
    poster: "/images/home/home-ristic-poster.jpg",
    kicker: "Born from Nature’s Rhythm",
    title: "Ristic",
    text: "Inspired by the raw power of nature, Ristic celebrates organic creation: unpredictable, unrepeatable, alive.",
    align: "bottom-left",
  },
  "hearts-crossing": {
    video: "/video/home-hearts-crossing.mp4",
    poster: "/images/home/home-hearts-crossing-poster.jpg",
    title: "Hearts Crossing",
    text: "Every love story begins where two paths intersect. Hearts Crossing celebrates that meeting point, where two journeys become one shared destiny.",
    align: "top-right",
  },
};

function Panel({ id, href, single }: { id: CollectionStoryKey; href: string; single: boolean }) {
  const story = stories[id];
  const topRight = story.align === "top-right";
  return (
    <div
      data-tone="brand"
      className={cx(
        "relative flex overflow-hidden bg-brand p-6 text-cream md:p-16",
        single ? "aspect-4/5 md:aspect-panorama" : "aspect-4/5 md:aspect-square",
        topRight ? "flex-col items-end text-right" : "items-end",
      )}
    >
      <BackgroundVideo src={story.video} poster={story.poster} />
      <div
        aria-hidden="true"
        className={cx("absolute inset-0 to-transparent", topRight ? "bg-linear-to-b from-ink/70" : "bg-linear-to-t from-ink/70")}
      />
      <div className="relative max-w-md">
        {story.kicker ? <p className="font-display text-h3 tracking-heading">{story.kicker}</p> : null}
        <Heading level={3} size="display" className="mt-2">
          {story.title}
        </Heading>
        <p className={cx("mt-4 max-w-xs", topRight && "ml-auto")}>{story.text}</p>
        <Button href={href} variant="on-image" className="mt-8">
          Explore the Collection
        </Button>
      </div>
    </div>
  );
}

/**
 * Home S7: collection stories with a background video each. Two side by side (stacked on mobile);
 * a single one becomes a wide banner (16:7 on desktop, 4:5 on mobile), never a tall panel.
 */
export function CollectionStories({ show, labelledBy }: { show: { id: CollectionStoryKey; href: string }[]; labelledBy: string }) {
  const single = show.length === 1;
  return (
    <section aria-labelledby={labelledBy} className="px-gutter">
      <div className={cx("mx-auto grid max-w-content gap-8", !single && "md:grid-cols-2")}>
        {show.map((item) => (
          <Panel key={item.id} id={item.id} href={item.href} single={single} />
        ))}
      </div>
    </section>
  );
}
