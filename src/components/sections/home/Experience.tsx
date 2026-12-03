import { Container, Heading, Icon, type IconName } from "@/components/ui";
import { getDictionary } from "@/i18n/dictionaries";
import { TitleWithRules } from "../shared/TitleWithRules";

const benefits = ["shipping", "returns", "certificate", "handcrafted"] as const satisfies readonly IconName[];

/** Home S8: "The Experience", subtitle and four benefits with their own line icons (4 columns on desktop, 2 on mobile). */
export async function Experience() {
  const { home } = await getDictionary();
  const t = home.experience;
  return (
    <section aria-labelledby="experience-title" className="pb-section">
      <TitleWithRules id="experience-title" title={t.title} subtitle={t.subtitle} />
      <Container>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-12 pt-6 lg:grid-cols-4">
          {benefits.map((icon) => (
            <li key={icon} className="flex flex-col items-center text-center">
              <Icon name={icon} className="size-10 text-brand" />
              <Heading level={3} size="h4" className="mt-6">
                {t.benefits[icon].title}
              </Heading>
              <p className="mt-3 max-w-xs text-small md:text-body">{t.benefits[icon].text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
