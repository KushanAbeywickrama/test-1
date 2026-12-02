import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { headingId, SECTION_IDS } from "@/config/site";
import { heroContent } from "@/content/hero";
import { TestRunPanel } from "./test-run-panel";

export function Hero() {
  const content = heroContent;

  return (
    <Section id={SECTION_IDS.hero} spacing="lg" className="overflow-hidden">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="text-center lg:text-left">
          <Badge>
            <Sparkles aria-hidden="true" className="size-3.5" />
            {content.badge}
          </Badge>

          <Heading level={1} size="display" id={headingId(SECTION_IDS.hero)} className="mt-6">
            {content.title} <span className="text-primary">{content.titleHighlight}</span>
          </Heading>

          <p className="mx-auto mt-6 max-w-xl text-lg text-pretty text-muted lg:mx-0">
            {content.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Button href={content.primaryCta.href} size="lg">
              {content.primaryCta.label}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Button>
            <Button href={content.secondaryCta.href} size="lg" variant="secondary">
              {content.secondaryCta.label}
            </Button>
          </div>

          <p className="mt-6 inline-flex items-center gap-2 text-sm text-muted">
            <ShieldCheck aria-hidden="true" className="size-4 shrink-0 text-success" />
            {content.trustLine}
          </p>
        </div>

        <TestRunPanel content={content.panel} />
      </Container>
    </Section>
  );
}
