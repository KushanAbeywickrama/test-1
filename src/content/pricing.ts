import { SECTION_IDS } from "@/config/site";
import type { PricingContent } from "@/types/content";

export const pricingContent: PricingContent = {
  intro: {
    eyebrow: "Pricing",
    title: "Simple pricing that scales with your team",
    description:
      "Start free and upgrade when you need more parallel runs, seats or compliance controls.",
  },
  highlightLabel: "Most popular",
  plans: [
    {
      name: "Starter",
      price: "$0",
      period: "per month",
      description: "For individuals and side projects getting started with automation.",
      features: [
        "1,000 test runs / month",
        "2 parallel browsers",
        "Community support",
        "7-day run history",
      ],
      cta: { label: "Start for free", href: `#${SECTION_IDS.cta}` },
      highlighted: false,
    },
    {
      name: "Team",
      price: "$49",
      period: "per user / month",
      description: "For product teams that ship every day and need fast, reliable feedback.",
      features: [
        "Unlimited test runs",
        "20 parallel browsers",
        "AI test generation",
        "Flaky test detection",
        "90-day run history",
      ],
      cta: { label: "Start free trial", href: `#${SECTION_IDS.cta}` },
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "annual contract",
      description: "For organisations with advanced security, scale and support needs.",
      features: [
        "Unlimited parallel browsers",
        "SSO, SCIM and audit logs",
        "Private cloud or on-prem grid",
        "Dedicated success engineer",
        "99.95% uptime SLA",
      ],
      cta: { label: "Contact sales", href: `#${SECTION_IDS.cta}` },
      highlighted: false,
    },
  ],
};
