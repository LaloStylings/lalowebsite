import { Button, Heading } from "@/components/ui";
import { cx } from "@/lib/cx";
import { getDictionary } from "@/i18n/dictionaries";
import type { Dictionary } from "@/i18n/en";
import { BackgroundVideo } from "../shared/BackgroundVideo";

export type CollectionStoryKey = "ristic" | "hearts-crossing";

type Story = {
  video: string;
  poster: string;
  title: string;
  kicker?: (t: Dictionary["home"]["stories"]) => string;
  text: (t: Dictionary["home"]["stories"]) => string;
  /** Where the copy sits on the panel, as on the original site. */
  align: "bottom-left" | "top-right";
};

const stories: Record<CollectionStoryKey, Story> = {
  ristic: {
    video: "/video/home-ristic.mp4",
    poster: "/images/home/home-ristic-poster.jpg",
    kicker: (t) => t.ristic.kicker,
    title: "Ristic",
    text: (t) => t.ristic.text,
    align: "bottom-left",
  },
  "hearts-crossing": {
    video: "/video/home-hearts-crossing.mp4",
    poster: "/images/home/home-hearts-crossing-poster.jpg",
    title: "Hearts Crossing",
    text: (t) => t.heartsCrossing.text,
    align: "top-right",
  },
};

function Panel({ id, href, single, t }: { id: CollectionStoryKey; href: string; single: boolean; t: Dictionary["home"]["stories"] }) {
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
        {story.kicker ? <p className="font-display text-h3 tracking-heading">{story.kicker(t)}</p> : null}
        <Heading level={3} size="display" className="mt-2">
          {story.title}
        </Heading>
        <p className={cx("mt-4 max-w-xs", topRight && "ml-auto")}>{story.text(t)}</p>
        <Button href={href} variant="on-image" className="mt-8">
          {t.explore}
        </Button>
      </div>
    </div>
  );
}

/**
 * Home S7: collection stories with a background video each. Two side by side (stacked on mobile);
 * a single one becomes a wide banner (16:7 on desktop, 4:5 on mobile), never a tall panel.
 */
export async function CollectionStories({ show, labelledBy }: { show: { id: CollectionStoryKey; href: string }[]; labelledBy: string }) {
  const { home } = await getDictionary();
  const single = show.length === 1;
  return (
    <section aria-labelledby={labelledBy} className="px-gutter">
      <div className={cx("mx-auto grid max-w-content gap-8", !single && "md:grid-cols-2")}>
        {show.map((item) => (
          <Panel key={item.id} id={item.id} href={item.href} single={single} t={home.stories} />
        ))}
      </div>
    </section>
  );
}
