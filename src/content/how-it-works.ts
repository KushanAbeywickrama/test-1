import type { HowItWorksContent } from "@/types/content";

export const howItWorksContent: HowItWorksContent = {
  intro: {
    eyebrow: "How it works",
    title: "From zero to a green pipeline in an afternoon",
    description:
      "No rewrites and no new framework to learn. AssureQA fits the workflow you already have.",
  },
  stepLabel: "Step",
  steps: [
    {
      title: "Connect your app",
      description:
        "Point AssureQA at a staging URL or OpenAPI spec and link your repository in a couple of clicks.",
    },
    {
      title: "Generate and refine tests",
      description:
        "AI drafts tests for your critical journeys. Review them in a pull request and edit them like any other code.",
    },
    {
      title: "Ship with every commit",
      description:
        "Tests run on every pull request across the browser grid, with clear failure reports and auto-healing selectors.",
    },
  ],
};
