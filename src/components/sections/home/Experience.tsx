import { Container, Heading, Icon } from "@/components/ui";
import { TitleWithRules } from "../shared/TitleWithRules";

const benefits = [
  { title: "FREE STANDARD SHIPPING", text: "Enjoy complimentary shipping on all orders—always." },
  { title: "HASSLE-FREE RETURNS", text: "We offer warranty and easy returns for your peace of mind." },
  { title: "CERTIFIED AUTHENTICITY", text: "Each piece is verified and comes with its certificate of authenticity." },
  { title: "HANDCRAFTED IN THE USA", text: "Every jewel is made one by one, by skilled artisans in the U.S." },
];

/** Home S8: "THE EXPERIENCE", subtitle and four benefits (4 columns on desktop, 2 on mobile). */
export function Experience() {
  return (
    <section aria-labelledby="experience-title" className="pb-section">
      <TitleWithRules
        id="experience-title"
        title="THE EXPERIENCE"
        subtitle="Because every detail matters when it’s made for you."
      />
      <Container>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-12 pt-6 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <li key={benefit.title} className="flex flex-col items-center text-center">
              <Icon name="star" className="size-10 text-brand" />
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
