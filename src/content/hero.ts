import { SECTION_IDS } from "@/config/site";
import type { HeroContent } from "@/types/content";

export const heroContent: HeroContent = {
  badge: "New: AI test generation is now GA",
  title: "Ship faster.",
  titleHighlight: "Break nothing.",
  description:
    "AssureQA writes, runs and maintains your end-to-end, API and cross-browser tests — then tells you exactly what broke and why, before your users ever see it.",
  primaryCta: { label: "Start free trial", href: `#${SECTION_IDS.cta}` },
  secondaryCta: { label: "See how it works", href: `#${SECTION_IDS.howItWorks}` },
  trustLine: "Free for 14 days · No credit card required · SOC 2 Type II",
  panel: {
    caption: "Example AssureQA test run: 1,248 passed, 3 failed, 12 running on the main branch.",
    pipeline: "checkout-flow · run #4821",
    branch: "main",
    summary: { passed: 1248, failed: 3, running: 12 },
    summaryLabels: { passed: "Passed", failed: "Failed", running: "Running" },
    progressLabel: "Test run progress",
    rows: [
      {
        name: "Guest checkout completes",
        browser: "Chrome 131",
        duration: "4.2s",
        status: "passed",
      },
      { name: "Apply discount code", browser: "Safari 18", duration: "3.8s", status: "passed" },
      {
        name: "Payment declined message",
        browser: "Firefox 133",
        duration: "5.1s",
        status: "failed",
      },
      { name: "Order history loads", browser: "Edge 131", duration: "2.9s", status: "passed" },
      { name: "Refund via API", browser: "API", duration: "—", status: "running" },
    ],
  },
};
