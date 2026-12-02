import { Heading } from "@/components/ui/heading";
import { cn } from "@/lib/utils";
import type { SectionIntro as SectionIntroContent } from "@/types/content";

export interface SectionIntroProps {
  content: SectionIntroContent;
  headingId: string;
  className?: string;
}

/** Eyebrow, h2 and lead paragraph shared by most sections. */
export function SectionIntro({ content, headingId, className }: SectionIntroProps) {
  return (
    <div className={cn("mx-auto max-w-2xl text-center", className)}>
      <p className="text-sm font-semibold tracking-wide text-primary uppercase">
        {content.eyebrow}
      </p>
      <Heading level={2} id={headingId} className="mt-3">
        {content.title}
      </Heading>
      <p className="mt-4 text-lg text-pretty text-muted">{content.description}</p>
    </div>
  );
}
