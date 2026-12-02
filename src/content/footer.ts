import { CirclePlay, Mail, MessagesSquare, Rss } from "lucide-react";
import { SECTION_IDS } from "@/config/site";
import type { FooterContent } from "@/types/content";

export const footerContent: FooterContent = {
  tagline: "The AI-powered testing platform for teams that ship every day.",
  navLabel: "Footer",
  socialLabel: "Follow AssureQA",
  columns: [
    {
      title: "Product",
      links: [
        { label: "Features", href: `#${SECTION_IDS.features}` },
        { label: "Pricing", href: `#${SECTION_IDS.pricing}` },
        { label: "Integrations", href: "#" },
        { label: "Changelog", href: "#" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "#" },
        { label: "Careers", href: "#" },
        { label: "Customers", href: `#${SECTION_IDS.testimonials}` },
        { label: "Contact", href: "#" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Documentation", href: "#" },
        { label: "Guides", href: "#" },
        { label: "Status", href: "#" },
        { label: "FAQ", href: `#${SECTION_IDS.faq}` },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy", href: "#" },
        { label: "Terms", href: "#" },
        { label: "Security", href: "#" },
      ],
    },
  ],
  social: [
    { label: "AssureQA community forum", href: "#", icon: MessagesSquare },
    { label: "AssureQA blog", href: "#", icon: Rss },
    { label: "AssureQA newsletter", href: "#", icon: Mail },
    { label: "AssureQA video tutorials", href: "#", icon: CirclePlay },
  ],
  copyright: (year) => `© ${year} AssureQA, Inc. All rights reserved.`,
};
