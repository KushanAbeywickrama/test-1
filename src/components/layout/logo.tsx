import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { cn } from "@/lib/utils";

export interface LogoProps {
  /** Accessible name for the home link, e.g. "AssureQA home". */
  label: string;
  className?: string;
}

export function Logo({ label, className }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={label}
      className={cn(
        "inline-flex items-center gap-2 rounded-control text-lg font-bold tracking-tight text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
        className,
      )}
    >
      {/* Decorative mark: the link's accessible name comes from aria-label. */}
      <Image src="/logo.svg" alt="" width={32} height={32} priority />
      <span>{SITE_CONFIG.name}</span>
    </Link>
  );
}
