import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { headingId, SECTION_IDS } from "@/config/site";
import { featuresContent } from "@/content/features";
import { Features } from "./features";

describe("Features", () => {
  it("is a labelled section with the expected id", () => {
    render(<Features />);
    const section = screen.getByRole("region", { name: featuresContent.intro.title });
    expect(section).toHaveAttribute("id", SECTION_IDS.features);
    expect(section).toHaveAttribute("aria-labelledby", headingId(SECTION_IDS.features));
  });

  it("renders the section heading as an h2", () => {
    render(<Features />);
    expect(
      screen.getByRole("heading", { level: 2, name: featuresContent.intro.title }),
    ).toBeInTheDocument();
  });

  it("renders all six feature cards as articles with h3 headings", () => {
    render(<Features />);
    const articles = screen.getAllByRole("article");
    expect(articles).toHaveLength(6);

    featuresContent.items.forEach((feature, index) => {
      const article = articles[index];
      if (!article) throw new Error(`Missing article for ${feature.title}`);
      expect(
        within(article).getByRole("heading", { level: 3, name: feature.title }),
      ).toBeInTheDocument();
      expect(within(article).getByText(feature.description)).toBeInTheDocument();
    });
  });

  it("includes every required feature", () => {
    render(<Features />);
    for (const title of [
      "AI Test Generation",
      "Cross-Browser Grid",
      "API Testing",
      "CI/CD Native",
      "Flaky Test Detection",
      "Quality Analytics",
    ]) {
      expect(screen.getByRole("heading", { level: 3, name: title })).toBeInTheDocument();
    }
  });

  it("hides decorative icons from assistive technology", () => {
    const { container } = render(<Features />);
    const icons = container.querySelectorAll("svg");
    expect(icons.length).toBe(6);
    icons.forEach((icon) => expect(icon).toHaveAttribute("aria-hidden", "true"));
  });
});
