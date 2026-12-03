import { Container, Heading } from "@/components/ui";
import type { HeadingLevel } from "@/components/ui";

type TitleWithRulesProps = {
  title: string;
  level?: HeadingLevel;
  /** Optional line under the title (e.g. "Because every detail matters..."). */
  subtitle?: string;
  id?: string;
};

/**
 * Centered section title between two thin rules (rules above and below on mobile),
 * as used between the home sections of the current site.
 */
export function TitleWithRules({ title, level = 2, subtitle, id }: TitleWithRulesProps) {
  return (
    <Container className="py-10 md:py-12">
      <div className="flex flex-col items-center gap-6 md:flex-row">
        <span aria-hidden="true" className="h-px w-full bg-line md:flex-1" />
        <Heading level={level} size="h3" id={id} className="max-w-md text-center">
          {title}
        </Heading>
        <span aria-hidden="true" className="h-px w-full bg-line md:flex-1" />
      </div>
      {subtitle ? <p className="mt-4 text-center text-small text-ink-muted">{subtitle}</p> : null}
    </Container>
  );
}
