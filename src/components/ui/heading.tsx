import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export const headingVariants = cva("font-bold tracking-tight text-balance", {
  variants: {
    size: {
      display: "text-4xl sm:text-5xl lg:text-6xl",
      xl: "text-3xl sm:text-4xl",
      lg: "text-2xl sm:text-3xl",
      md: "text-lg font-semibold",
      sm: "text-base font-semibold",
    },
  },
  defaultVariants: {
    size: "xl",
  },
});

type HeadingLevel = 1 | 2 | 3 | 4;

export interface HeadingProps
  extends ComponentPropsWithoutRef<"h2">, VariantProps<typeof headingVariants> {
  /** Semantic level (h1–h4). Visual size is controlled separately with `size`. */
  level: HeadingLevel;
}

export function Heading({ level, size, className, ...props }: HeadingProps) {
  const Tag = `h${level}` as const;
  return <Tag className={cn(headingVariants({ size }), className)} {...props} />;
}
