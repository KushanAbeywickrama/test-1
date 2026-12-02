import type { LucideIcon } from "lucide-react";

export interface LinkItem {
  label: string;
  href: string;
}

export interface SectionIntro {
  eyebrow: string;
  title: string;
  description: string;
}

export interface SiteContent {
  title: string;
  titleTemplate: string;
  description: string;
  keywords: string[];
  ogImageAlt: string;
  logoLabel: string;
  skipLinkLabel: string;
  primaryNavLabel: string;
  mobileNavLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
}

export interface HeaderContent {
  links: LinkItem[];
  signIn: LinkItem;
  startTrial: LinkItem;
}

export type TestStatus = "passed" | "failed" | "running";

export interface TestRunRow {
  name: string;
  browser: string;
  duration: string;
  status: TestStatus;
}

export interface TestRunPanelContent {
  caption: string;
  pipeline: string;
  branch: string;
  summary: Record<TestStatus, number>;
  summaryLabels: Record<TestStatus, string>;
  progressLabel: string;
  rows: TestRunRow[];
}

export interface HeroContent {
  badge: string;
  title: string;
  titleHighlight: string;
  description: string;
  primaryCta: LinkItem;
  secondaryCta: LinkItem;
  trustLine: string;
  panel: TestRunPanelContent;
}

export interface LogoCloudContent {
  title: string;
  companies: string[];
}

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface FeaturesContent {
  intro: SectionIntro;
  items: Feature[];
}

export interface Step {
  title: string;
  description: string;
}

export interface HowItWorksContent {
  intro: SectionIntro;
  stepLabel: string;
  steps: Step[];
}

export interface Stat {
  value: string;
  label: string;
}

export interface StatsContent {
  title: string;
  items: Stat[];
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: LinkItem;
  highlighted: boolean;
}

export interface PricingContent {
  intro: SectionIntro;
  highlightLabel: string;
  plans: PricingPlan[];
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  avatarAlt: string;
}

export interface TestimonialsContent {
  intro: SectionIntro;
  items: Testimonial[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqContent {
  intro: SectionIntro;
  items: FaqItem[];
}

export interface FinalCtaContent {
  title: string;
  description: string;
  primaryCta: LinkItem;
  secondaryCta: LinkItem;
}

export interface FooterColumn {
  title: string;
  links: LinkItem[];
}

export interface SocialLink extends LinkItem {
  icon: LucideIcon;
}

export interface FooterContent {
  tagline: string;
  navLabel: string;
  socialLabel: string;
  columns: FooterColumn[];
  social: SocialLink[];
  copyright: (year: number) => string;
}
