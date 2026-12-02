import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./button";

describe("Button", () => {
  it("renders a native button with type='button' by default", () => {
    render(<Button>Run tests</Button>);
    const button = screen.getByRole("button", { name: "Run tests" });
    expect(button).toHaveAttribute("type", "button");
  });

  it("respects an explicit type", () => {
    render(<Button type="submit">Submit</Button>);
    expect(screen.getByRole("button", { name: "Submit" })).toHaveAttribute("type", "submit");
  });

  it("calls onClick when clicked", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Click me</Button>);
    await userEvent.click(screen.getByRole("button", { name: "Click me" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("does not fire onClick when disabled", async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Disabled
      </Button>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Disabled" }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("renders a link when href is provided", () => {
    render(<Button href="#pricing">See pricing</Button>);
    const link = screen.getByRole("link", { name: "See pricing" });
    expect(link).toHaveAttribute("href", "#pricing");
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("applies variant and size classes and merges className", () => {
    render(
      <Button variant="secondary" size="lg" className="mt-4">
        Styled
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Styled" });
    expect(button).toHaveClass("border-border", "h-12", "mt-4");
    expect(button).not.toHaveClass("bg-primary");
  });
});
