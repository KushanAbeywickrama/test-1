import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/utils";

export const cardVariants = cva("relative flex flex-col rounded-card border bg-surface", {
  variants: {
    variant: {
      default: "border-border shadow-sm",
      interactive: "border-border shadow-sm transition-shadow hover:shadow-md",
      highlighted: "border-primary shadow-lg ring-2 ring-primary",
      ghost: "border-transparent bg-transparent",
    },
    padding: {
      none: "",
      md: "p-6",
      lg: "p-8",
    },
  },
  defaultVariants: {
    variant: "default",
    padding: "md",
  },
});

type CardElement = "div" | "article" | "figure";

export interface CardProps
  extends ComponentPropsWithoutRef<"div">, VariantProps<typeof cardVariants> {
  as?: CardElement;
}

export function Card({ as = "div", className, variant, padding, ...props }: CardProps) {
  const Component: ElementType = as;
  return <Component className={cn(cardVariants({ variant, padding }), className)} {...props} />;
}
