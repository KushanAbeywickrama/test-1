import type { TestimonialsContent } from "@/types/content";

export const testimonialsContent: TestimonialsContent = {
  intro: {
    eyebrow: "Customers",
    title: "Loved by QA engineers and the developers they protect",
    description: "Teams of every size use AssureQA to release more often with fewer incidents.",
  },
  items: [
    {
      quote:
        "We cut our regression cycle from three days to forty minutes. Our QA team now spends its time on exploratory testing instead of babysitting scripts.",
      name: "Priya Raman",
      role: "QA Lead",
      company: "Harborline",
      avatar: "/avatars/priya-raman.svg",
      avatarAlt: "Portrait of Priya Raman",
    },
    {
      quote:
        "Flaky test detection alone paid for the platform. Engineers trust a red build again, so they actually stop and fix it.",
      name: "Daniel Okafor",
      role: "VP of Engineering",
      company: "Cobaltix",
      avatar: "/avatars/daniel-okafor.svg",
      avatarAlt: "Portrait of Daniel Okafor",
    },
    {
      quote:
        "AI-generated tests land as normal pull requests, so they go through the same review as our code. That made adoption painless.",
      name: "Mei Tanaka",
      role: "Staff SDET",
      company: "Lumora",
      avatar: "/avatars/mei-tanaka.svg",
      avatarAlt: "Portrait of Mei Tanaka",
    },
  ],
};
