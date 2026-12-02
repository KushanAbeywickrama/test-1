import { Quote } from "lucide-react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { headingId, SECTION_IDS } from "@/config/site";
import { testimonialsContent } from "@/content/testimonials";
import { SectionIntro } from "./section-intro";

export function Testimonials() {
  const { intro, items } = testimonialsContent;

  return (
    <Section id={SECTION_IDS.testimonials} tone="alt">
      <Container>
        <SectionIntro content={intro} headingId={headingId(SECTION_IDS.testimonials)} />

        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.name} className="flex">
              <Card as="article" className="w-full">
                <figure className="flex h-full flex-col">
                  <Quote aria-hidden="true" className="size-8 text-primary" />
                  <blockquote className="mt-4 flex-1 text-pretty">
                    <p>{item.quote}</p>
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-4 border-t border-border pt-6">
                    <Image
                      src={item.avatar}
                      alt={item.avatarAlt}
                      width={48}
                      height={48}
                      className="size-12 rounded-full"
                    />
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-muted">
                        {item.role}, {item.company}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
