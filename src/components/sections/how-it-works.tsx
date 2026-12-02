import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { headingId, SECTION_IDS } from "@/config/site";
import { howItWorksContent } from "@/content/how-it-works";
import { SectionIntro } from "./section-intro";

export function HowItWorks() {
  const { intro, stepLabel, steps } = howItWorksContent;

  return (
    <Section id={SECTION_IDS.howItWorks} tone="alt">
      <Container>
        <SectionIntro content={intro} headingId={headingId(SECTION_IDS.howItWorks)} />

        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="relative flex flex-col items-center text-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground shadow-md">
                <span className="sr-only">{stepLabel} </span>
                {index + 1}
              </span>
              <Heading level={3} size="md" className="mt-5">
                {step.title}
              </Heading>
              <p className="mt-2 max-w-sm text-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
