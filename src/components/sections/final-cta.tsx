import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { headingId, SECTION_IDS } from "@/config/site";
import { finalCtaContent } from "@/content/cta";

export function FinalCta() {
  const { title, description, primaryCta, secondaryCta } = finalCtaContent;

  return (
    <Section id={SECTION_IDS.cta} tone="primary" spacing="lg">
      <Container size="md" className="text-center">
        <Heading level={2} id={headingId(SECTION_IDS.cta)}>
          {title}
        </Heading>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-pretty">{description}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button href={primaryCta.href} variant="inverse" size="lg">
            {primaryCta.label}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Button>
          <Button href={secondaryCta.href} variant="inverse-outline" size="lg">
            {secondaryCta.label}
          </Button>
        </div>
      </Container>
    </Section>
  );
}
