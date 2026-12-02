import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { headingId, SECTION_IDS } from "@/config/site";
import { logoCloudContent } from "@/content/logos";

export function LogoCloud() {
  return (
    <Section id={SECTION_IDS.logos} tone="alt" spacing="sm">
      <Container>
        <Heading
          level={2}
          size="sm"
          id={headingId(SECTION_IDS.logos)}
          className="text-center font-medium text-muted"
        >
          {logoCloudContent.title}
        </Heading>
        <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
          {logoCloudContent.companies.map((company) => (
            <li
              key={company}
              className="text-center text-lg font-bold tracking-tight text-muted sm:text-xl"
            >
              {company}
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
