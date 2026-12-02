import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-control font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground shadow-sm hover:bg-primary-hover",
        secondary: "border border-border bg-surface text-foreground shadow-sm hover:bg-surface-alt",
        ghost: "text-foreground hover:bg-surface-alt",
        inverse: "bg-background text-foreground shadow-sm hover:bg-surface-alt",
        "inverse-outline":
          "border border-primary-foreground text-primary-foreground hover:bg-primary-hover",
      },
      size: {
        sm: "h-9 px-3 text-sm",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-6 text-base",
        icon: "size-11",
      },
      fullWidth: {
        true: "w-full",
        false: "",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      fullWidth: false,
    },
  },
);

type ButtonVariantProps = VariantProps<typeof buttonVariants>;

interface ButtonBaseProps extends ButtonVariantProps {
  className?: string;
  children: ReactNode;
}

export interface ButtonAsButtonProps
  extends ButtonBaseProps, Omit<ComponentPropsWithoutRef<"button">, keyof ButtonBaseProps> {
  href?: undefined;
}

export interface ButtonAsLinkProps
  extends
    ButtonBaseProps,
    Omit<ComponentPropsWithoutRef<typeof Link>, keyof ButtonBaseProps | "href"> {
  href: string;
}

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

function isLinkProps(props: ButtonProps): props is ButtonAsLinkProps {
  return typeof props.href === "string";
}

/** Renders a <button>, or a Next.js <Link> when `href` is provided. */
export function Button(props: ButtonProps) {
  if (isLinkProps(props)) {
    const { variant, size, fullWidth, className, children, href, ...rest } = props;
    return (
      <Link
        href={href}
        className={cn(buttonVariants({ variant, size, fullWidth }), className)}
        {...rest}
      >
        {children}
      </Link>
    );
  }

  const { variant, size, fullWidth, className, children, type = "button", ...rest } = props;
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size, fullWidth }), className)}
      {...rest}
    >
      {children}
    </button>
  );
}
