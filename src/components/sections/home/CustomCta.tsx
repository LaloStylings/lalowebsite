import Image from "next/image";
import { Button, Container, Heading } from "@/components/ui";
import { getDictionary } from "@/i18n/dictionaries";
import { ConsultationDialog } from "../shared/ConsultationDialog";

/** Home S10: image banner with the custom-jewelry message; consultation popup and "Explore" on the right. */
export async function CustomCta() {
  const { home } = await getDictionary();
  const t = home.customCta;
  return (
    <section
      aria-labelledby="custom-cta-title"
      data-tone="brand"
      className="relative mt-section overflow-hidden text-cream"
    >
      <Image
        src="/images/home/home-cta-jeweler.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-ink/50" />
      <Container className="relative grid min-h-96 gap-10 py-16 md:grid-cols-2 md:py-20">
        <div className="max-w-xl">
          <Heading level={2} size="h1" id="custom-cta-title">
            {t.title}
          </Heading>
          <p className="mt-6">{t.text}</p>
        </div>
        <div className="flex flex-col items-start gap-4 md:items-end md:justify-end">
          <ConsultationDialog />
          <Button href="/custom-jewelry" variant="link">
            {t.explore}
          </Button>
        </div>
      </Container>
    </section>
  );
}
