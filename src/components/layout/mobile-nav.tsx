"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { MOBILE_NAV_ID } from "@/config/site";
import { cn } from "@/lib/utils";
import type { LinkItem } from "@/types/content";

export interface MobileNavProps {
  links: LinkItem[];
  signIn: LinkItem;
  startTrial: LinkItem;
  navLabel: string;
  openLabel: string;
  closeLabel: string;
}

/** Disclosure-style mobile menu: toggles with aria-expanded and closes on Escape or link click. */
export function MobileNav({
  links,
  signIn,
  startTrial,
  navLabel,
  openLabel,
  closeLabel,
}: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = useCallback((restoreFocus: boolean) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") close(true);
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, close]);

  const Icon = open ? X : Menu;

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={MOBILE_NAV_ID}
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen((value) => !value)}
        className={buttonVariants({ variant: "ghost", size: "icon" })}
      >
        <Icon aria-hidden="true" className="size-6" />
      </button>

      <div
        id={MOBILE_NAV_ID}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-border bg-background shadow-lg"
      >
        <nav aria-label={navLabel} className="px-4 pt-2 pb-6 sm:px-6">
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => close(false)}
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "lg", fullWidth: true }),
                    "justify-start",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid gap-3 border-t border-border pt-4">
            <Button href={signIn.href} variant="secondary" fullWidth onClick={() => close(false)}>
              {signIn.label}
            </Button>
            <Button href={startTrial.href} fullWidth onClick={() => close(false)}>
              {startTrial.label}
            </Button>
          </div>
        </nav>
      </div>
    </div>
  );
}
