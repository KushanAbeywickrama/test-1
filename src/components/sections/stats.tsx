import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { headingId, SECTION_IDS } from "@/config/site";
import { statsContent } from "@/content/stats";

export function Stats() {
  return (
    <Section id={SECTION_IDS.stats} tone="primary" spacing="sm">
      <Container>
        <Heading level={2} size="lg" id={headingId(SECTION_IDS.stats)} className="text-center">
          {statsContent.title}
        </Heading>
        <dl className="mt-10 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {statsContent.items.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse items-center text-center">
              <dt className="mt-2 text-sm font-medium">{stat.label}</dt>
              <dd className="text-4xl font-extrabold tracking-tight tabular-nums sm:text-5xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
