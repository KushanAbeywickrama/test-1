import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
  {
    variants: {
      variant: {
        primary: "bg-primary/10 text-primary ring-1 ring-primary/20 ring-inset",
        accent: "bg-accent/10 text-accent ring-1 ring-accent/20 ring-inset",
        success: "bg-success/10 text-success ring-1 ring-success/20 ring-inset",
        danger: "bg-danger/10 text-danger ring-1 ring-danger/20 ring-inset",
        solid: "bg-primary text-primary-foreground",
        outline: "text-muted ring-1 ring-border ring-inset",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);

export interface BadgeProps
  extends ComponentPropsWithoutRef<"span">, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
