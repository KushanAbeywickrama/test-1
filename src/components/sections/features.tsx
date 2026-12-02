import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { headingId, SECTION_IDS } from "@/config/site";
import { featuresContent } from "@/content/features";
import type { FeaturesContent } from "@/types/content";
import { SectionIntro } from "./section-intro";

export interface FeaturesProps {
  content?: FeaturesContent;
}

export function Features({ content = featuresContent }: FeaturesProps) {
  return (
    <Section id={SECTION_IDS.features}>
      <Container>
        <SectionIntro content={content.intro} headingId={headingId(SECTION_IDS.features)} />

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {content.items.map(({ title, description, icon: Icon }) => (
            <li key={title} className="flex">
              <Card as="article" variant="interactive" className="w-full">
                <span className="inline-flex size-11 items-center justify-center rounded-control bg-primary/10 text-primary">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <Heading level={3} size="md" className="mt-5">
                  {title}
                </Heading>
                <p className="mt-2 text-muted">{description}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
