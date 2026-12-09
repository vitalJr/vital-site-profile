import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import SectionHead from "./SectionHead";

describe("SectionHead", () => {
  it("renders the number, label and h2 title", () => {
    render(<SectionHead section="stack" label="Toolkit" title="Hello" />);
    expect(screen.getByText("Toolkit")).toHaveTextContent("04Toolkit");
    expect(screen.getByRole("heading", { level: 2, name: "Hello" })).toBeInTheDocument();
  });

  it("only renders the aside when provided", () => {
    const { rerender } = render(<SectionHead section="about" label="x" title="t" />);
    expect(screen.queryByText("side")).toBeNull();
    rerender(<SectionHead section="about" label="x" title="t" aside={<p>side</p>} />);
    expect(screen.getByText("side")).toBeInTheDocument();
  });
});
