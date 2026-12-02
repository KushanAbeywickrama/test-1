import { Bug, ChartColumn, Globe, Sparkles, Webhook, Workflow } from "lucide-react";
import type { FeaturesContent } from "@/types/content";

export const featuresContent: FeaturesContent = {
  intro: {
    eyebrow: "Features",
    title: "Everything you need to test with confidence",
    description:
      "One platform for every layer of your test pyramid — from the first generated test to the release dashboard.",
  },
  items: [
    {
      title: "AI Test Generation",
      description:
        "Describe a user journey in plain English and get a reviewed, maintainable end-to-end test in seconds.",
      icon: Sparkles,
    },
    {
      title: "Cross-Browser Grid",
      description:
        "Run in parallel on real Chrome, Safari, Firefox and Edge across desktop and mobile — no device lab to maintain.",
      icon: Globe,
    },
    {
      title: "API Testing",
      description:
        "Contract, functional and load tests for REST and GraphQL, sharing fixtures with your UI suites.",
      icon: Webhook,
    },
    {
      title: "CI/CD Native",
      description:
        "First-class integrations for GitHub Actions, GitLab, Jenkins and CircleCI with pull-request status checks.",
      icon: Workflow,
    },
    {
      title: "Flaky Test Detection",
      description:
        "Automatically quarantine unstable tests, find the root cause and stop flakes from blocking releases.",
      icon: Bug,
    },
    {
      title: "Quality Analytics",
      description:
        "Track coverage, pass rate and mean time to repair across teams with dashboards your leadership will read.",
      icon: ChartColumn,
    },
  ],
};
