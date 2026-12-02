import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { headingId, SECTION_IDS } from "@/config/site";
import { faqContent } from "@/content/faq";
import { Faq } from "./faq";

function getDetails(question: string): HTMLDetailsElement {
  const heading = screen.getByRole("heading", { level: 3, name: question });
  const details = heading.closest("details");
  if (!details) throw new Error(`No <details> found for "${question}"`);
  return details;
}

describe("Faq", () => {
  it("is a labelled section with the expected id", () => {
    render(<Faq />);
    const section = screen.getByRole("region", { name: faqContent.intro.title });
    expect(section).toHaveAttribute("id", SECTION_IDS.faq);
    expect(section).toHaveAttribute("aria-labelledby", headingId(SECTION_IDS.faq));
  });

  it("renders six questions using <details>/<summary>", () => {
    const { container } = render(<Faq />);
    expect(faqContent.items).toHaveLength(6);
    expect(container.querySelectorAll("details")).toHaveLength(6);
    expect(container.querySelectorAll("details > summary")).toHaveLength(6);
  });

  it("starts with every answer collapsed", () => {
    render(<Faq />);
    for (const item of faqContent.items) {
      expect(getDetails(item.question).open).toBe(false);
    }
  });

  it("expands and collapses an answer when its summary is clicked", async () => {
    const user = userEvent.setup();
    render(<Faq />);
    const first = faqContent.items[0];
    if (!first) throw new Error("FAQ content is empty");

    const details = getDetails(first.question);
    const summary = details.querySelector("summary");
    if (!summary) throw new Error("Missing summary");

    await user.click(summary);
    expect(details.open).toBe(true);
    expect(screen.getByText(first.answer)).toBeInTheDocument();

    await user.click(summary);
    expect(details.open).toBe(false);
  });

  it("renders custom content passed via props", () => {
    render(
      <Faq
        content={{
          intro: { eyebrow: "Help", title: "Custom FAQ", description: "Desc" },
          items: [{ question: "Custom question?", answer: "Custom answer." }],
        }}
      />,
    );
    expect(screen.getByRole("heading", { level: 2, name: "Custom FAQ" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Custom question?" })).toBeInTheDocument();
  });
});
