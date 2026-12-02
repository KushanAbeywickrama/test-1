import { SECTION_IDS } from "@/config/site";
import type { HeaderContent, SiteContent } from "@/types/content";

export const siteContent: SiteContent = {
  title: "AssureQA — Ship faster. Break nothing.",
  titleTemplate: "%s | AssureQA",
  description:
    "AssureQA is the AI-powered testing platform for modern teams: generate tests, run them across every browser, catch flaky tests and ship with confidence.",
  keywords: [
    "test automation",
    "QA platform",
    "end-to-end testing",
    "cross-browser testing",
    "API testing",
    "flaky test detection",
  ],
  ogImageAlt: "AssureQA — Ship faster. Break nothing.",
  logoLabel: "AssureQA home",
  skipLinkLabel: "Skip to content",
  primaryNavLabel: "Primary",
  mobileNavLabel: "Mobile",
  openMenuLabel: "Open menu",
  closeMenuLabel: "Close menu",
};

export const headerContent: HeaderContent = {
  links: [
    { label: "Features", href: `#${SECTION_IDS.features}` },
    { label: "How it works", href: `#${SECTION_IDS.howItWorks}` },
    { label: "Pricing", href: `#${SECTION_IDS.pricing}` },
    { label: "Customers", href: `#${SECTION_IDS.testimonials}` },
    { label: "FAQ", href: `#${SECTION_IDS.faq}` },
  ],
  signIn: { label: "Sign in", href: "#" },
  startTrial: { label: "Start free trial", href: `#${SECTION_IDS.cta}` },
};
