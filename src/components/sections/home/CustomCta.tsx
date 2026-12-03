import Image from "next/image";
import { Button, Container, Heading } from "@/components/ui";
import { ConsultationDialog } from "../shared/ConsultationDialog";

/** Home S10: image banner with the custom-jewelry message; consultation popup and "Explore" on the right. */
export function CustomCta() {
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
            FROM OUR COLLECTIONS TO YOUR OWN CREATIONS.
          </Heading>
          <p className="mt-6">Discover exclusive designs or bring your vision to life with custom jewelry.</p>
        </div>
        <div className="flex flex-col items-start gap-4 md:items-end md:justify-end">
          <ConsultationDialog />
          <Button href="/custom-jewelry" variant="link">
            Explore
          </Button>
        </div>
      </Container>
    </section>
  );
}
