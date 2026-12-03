import { Fragment } from "react";
import { cx } from "@/lib/cx";

/** Renders paragraphs given as lists of lines, keeping the original line breaks. */
export function RichLines({ paragraphs, className }: { paragraphs: string[][]; className?: string }) {
  return (
    <div className={cx("space-y-4", className)}>
      {paragraphs.map((lines, i) => (
        <p key={i}>
          {lines.map((line, j) => (
            <Fragment key={j}>
              {j > 0 ? <br /> : null}
              {line}
            </Fragment>
          ))}
        </p>
      ))}
    </div>
  );
}
