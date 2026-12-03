import { Container, Heading } from "@/components/ui";
import { getDictionary } from "@/i18n/dictionaries";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

type CollectionHeaderProps = {
  title: string;
  description?: string | null;
  count: number;
  crumbs: Crumb[];
};

/** Listing header: breadcrumbs, title, description and number of pieces. */
export async function CollectionHeader({ title, description, count, crumbs }: CollectionHeaderProps) {
  const { common, listing } = await getDictionary();
  return (
    <section className="pt-12 pb-10 md:pt-16">
      <Container>
        <Breadcrumbs items={crumbs} label={listing.breadcrumb} />
        <Heading level={1} className="mt-6">
          {title}
        </Heading>
        {description ? <p className="mt-4 max-w-2xl text-ink-muted">{description}</p> : null}
        <p className="mt-4 text-eyebrow font-medium uppercase tracking-eyebrow text-brand">
          {count} {count === 1 ? common.piece : common.pieces}
        </p>
      </Container>
    </section>
  );
}
