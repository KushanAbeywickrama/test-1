import { SECTION_IDS } from "@/config/site";
import type { FinalCtaContent } from "@/types/content";

export const finalCtaContent: FinalCtaContent = {
  title: "Ready to ship without the fear?",
  description:
    "Start your 14-day free trial today. Connect your app in minutes and see your first AI-generated test before lunch.",
  primaryCta: { label: "Start free trial", href: "#" },
  secondaryCta: { label: "Talk to sales", href: `#${SECTION_IDS.pricing}` },
};
