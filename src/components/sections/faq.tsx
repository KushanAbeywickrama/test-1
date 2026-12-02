import { ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { headingId, SECTION_IDS } from "@/config/site";
import { faqContent } from "@/content/faq";
import type { FaqContent } from "@/types/content";
import { SectionIntro } from "./section-intro";

export interface FaqProps {
  content?: FaqContent;
}

export function Faq({ content = faqContent }: FaqProps) {
  return (
    <Section id={SECTION_IDS.faq}>
      <Container size="sm">
        <SectionIntro content={content.intro} headingId={headingId(SECTION_IDS.faq)} />

        <div className="mt-12 divide-y divide-border rounded-card border border-border bg-surface">
          {content.items.map((item) => (
            <details key={item.question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-card px-6 py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                <Heading level={3} size="sm">
                  {item.question}
                </Heading>
                <ChevronDown
                  aria-hidden="true"
                  className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="px-6 pb-6 text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  );
}
