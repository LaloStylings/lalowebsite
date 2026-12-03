import { Container, Heading, Icon, type IconName } from "@/components/ui";
import { TitleWithRules } from "../shared/TitleWithRules";

const benefits: { icon: IconName; title: string; text: string }[] = [
  { icon: "shipping", title: "Insured Shipping", text: "We ship every piece insured across the United States." },
  { icon: "returns", title: "Hassle-Free Returns", text: "We offer warranty and easy returns for your peace of mind." },
  { icon: "certificate", title: "Certified Authenticity", text: "Each piece is verified and comes with its certificate of authenticity." },
  { icon: "handcrafted", title: "Handcrafted in the USA", text: "Every jewel is made one by one, by skilled artisans in the U.S." },
];

/** Home S8: "The Experience", subtitle and four benefits with their own line icons (4 columns on desktop, 2 on mobile). */
export function Experience() {
  return (
    <section aria-labelledby="experience-title" className="pb-section">
      <TitleWithRules id="experience-title" title="The Experience" subtitle="Because every detail matters when it’s made for you." />
      <Container>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-12 pt-6 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <li key={benefit.title} className="flex flex-col items-center text-center">
              <Icon name={benefit.icon} className="size-10 text-brand" />
              <Heading level={3} size="h4" className="mt-6">
                {benefit.title}
              </Heading>
              <p className="mt-3 max-w-xs text-small md:text-body">{benefit.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
