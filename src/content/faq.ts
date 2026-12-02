import type { FaqContent } from "@/types/content";

export const faqContent: FaqContent = {
  intro: {
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    description: "Can't find what you're looking for? Our team replies within one business day.",
  },
  items: [
    {
      question: "Do I need to rewrite my existing tests?",
      answer:
        "No. AssureQA runs existing Playwright, Cypress and Selenium suites as they are, so you can migrate gradually or not at all.",
    },
    {
      question: "How does AI test generation work?",
      answer:
        "You describe a user journey and AssureQA explores your staging app to draft a test. Every generated test is opened as a pull request for your team to review.",
    },
    {
      question: "Which browsers and devices are supported?",
      answer:
        "The latest two versions of Chrome, Safari, Firefox and Edge on Windows, macOS, iOS and Android, running on real browsers in our grid.",
    },
    {
      question: "Is my application data secure?",
      answer:
        "Yes. AssureQA is SOC 2 Type II certified, encrypts data in transit and at rest, and offers private grids for regulated industries.",
    },
    {
      question: "How is flaky test detection different from retries?",
      answer:
        "Retries hide instability. AssureQA tracks each test's history, quarantines unstable tests and points to the likely root cause, such as timing or test data.",
    },
    {
      question: "Can I cancel or change plans at any time?",
      answer:
        "Yes. Monthly plans can be upgraded, downgraded or cancelled at any time from your billing settings, with no cancellation fees.",
    },
  ],
};
