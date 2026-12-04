import { Button, Container, Heading } from "@/components/ui";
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

function Panel({ id, href, t }: { id: CollectionStoryKey; href: string; t: Dictionary["home"]["stories"] }) {
  const story = stories[id];
  const topRight = story.align === "top-right";
  return (
    <div
      data-tone="brand"
      className={cx(
        "relative flex aspect-4/5 overflow-hidden bg-brand text-cream md:aspect-panorama md:max-h-[85vh]",
        topRight ? "items-start" : "items-end",
      )}
    >
      <BackgroundVideo src={story.video} poster={story.poster} />
      <div
        aria-hidden="true"
        className={cx("absolute inset-0 to-transparent", topRight ? "bg-linear-to-b from-ink/70" : "bg-linear-to-t from-ink/70")}
      />
      {/* Full width: a side gradient also darkens the side where the copy sits (as in the hero) */}
      <div
        aria-hidden="true"
        className={cx("absolute inset-0 from-ink/40 to-transparent to-60%", topRight ? "bg-linear-to-l" : "bg-linear-to-r")}
      />
      {/* The copy lines up with the site container (same left edge as the other section titles) */}
      <Container className={cx("relative flex py-6 md:py-16", topRight && "justify-end text-right")}>
        <div className="max-w-md">
          {story.kicker ? <p className="font-display text-h3 tracking-heading">{story.kicker(t)}</p> : null}
          <Heading level={3} size="display" className="mt-2">
            {story.title}
          </Heading>
          <p className={cx("mt-4 max-w-xs", topRight && "ml-auto")}>{story.text(t)}</p>
          <Button href={href} variant="on-image" className="mt-8">
            {t.explore}
          </Button>
        </div>
      </Container>
    </div>
  );
}

/**
 * Home S7: collection stories with a background video each, edge to edge: one under the other
 * with no gap, the copy alternating left (Ristic, bottom) and right (Hearts Crossing, top).
 * Wide banner on desktop (16:7, at most 85vh, video cropped to fill), 4:5 on mobile.
 */
export async function CollectionStories({ show, labelledBy }: { show: { id: CollectionStoryKey; href: string }[]; labelledBy: string }) {
  const { home } = await getDictionary();
  return (
    <section aria-labelledby={labelledBy}>
      {show.map((item) => (
        <Panel key={item.id} id={item.id} href={item.href} t={home.stories} />
      ))}
    </section>
  );
}
