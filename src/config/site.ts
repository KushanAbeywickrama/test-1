export const SITE_CONFIG = {
  name: "AssureQA",
  url: "https://assureqa.example.com",
  locale: "en_US",
  ogImage: "/og.png",
} as const;

export const MAIN_CONTENT_ID = "main-content";
export const MOBILE_NAV_ID = "mobile-nav";

export const SECTION_IDS = {
  hero: "hero",
  logos: "customers",
  features: "features",
  howItWorks: "how-it-works",
  stats: "results",
  pricing: "pricing",
  testimonials: "testimonials",
  faq: "faq",
  cta: "get-started",
} as const;

export type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS];

/** Heading ids used by aria-labelledby, derived from the section id. */
export function headingId(sectionId: SectionId): string {
  return `${sectionId}-heading`;
}
