import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { headingId, SECTION_IDS } from "@/config/site";
import { pricingContent } from "@/content/pricing";
import { SectionIntro } from "./section-intro";

export function Pricing() {
  const { intro, highlightLabel, plans } = pricingContent;

  return (
    <Section id={SECTION_IDS.pricing}>
      <Container>
        <SectionIntro content={intro} headingId={headingId(SECTION_IDS.pricing)} />

        <ul className="mx-auto mt-12 grid max-w-md gap-8 lg:max-w-none lg:grid-cols-3 lg:items-start">
          {plans.map((plan) => (
            <li key={plan.name} className="flex">
              <Card
                as="article"
                padding="lg"
                variant={plan.highlighted ? "highlighted" : "default"}
                className="w-full"
              >
                <div className="flex items-center justify-between gap-3">
                  <Heading level={3} size="md">
                    {plan.name}
                  </Heading>
                  {plan.highlighted ? <Badge variant="solid">{highlightLabel}</Badge> : null}
                </div>
                <p className="mt-2 text-sm text-muted">{plan.description}</p>
                <p className="mt-6 flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold tracking-tight">{plan.price}</span>
                  <span className="text-sm text-muted">{plan.period}</span>
                </p>
                <ul className="mt-6 space-y-3 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <Check aria-hidden="true" className="size-5 shrink-0 text-success" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  href={plan.cta.href}
                  variant={plan.highlighted ? "primary" : "secondary"}
                  fullWidth
                  className="mt-8"
                >
                  {plan.cta.label}
                </Button>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
