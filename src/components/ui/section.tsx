import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef } from "react";
import { headingId, type SectionId } from "@/config/site";
import { cn } from "@/lib/utils";

export const sectionVariants = cva("scroll-mt-20", {
  variants: {
    tone: {
      default: "bg-background text-foreground",
      alt: "border-y border-border bg-surface-alt text-foreground",
      primary: "bg-primary text-primary-foreground",
    },
    spacing: {
      sm: "py-12 sm:py-16",
      md: "py-16 sm:py-24",
      lg: "py-20 sm:py-28",
    },
  },
  defaultVariants: {
    tone: "default",
    spacing: "md",
  },
});

export interface SectionProps
  extends
    Omit<ComponentPropsWithoutRef<"section">, "id" | "aria-labelledby">,
    VariantProps<typeof sectionVariants> {
  /** Section id from SECTION_IDS; also derives the aria-labelledby heading id. */
  id: SectionId;
}

/** A landmark section, always labelled by its heading (`<id>-heading`). */
export function Section({ id, className, tone, spacing, ...props }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={headingId(id)}
      className={cn(sectionVariants({ tone, spacing }), className)}
      {...props}
    />
  );
}
