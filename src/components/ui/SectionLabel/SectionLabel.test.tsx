import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import SectionLabel from "./SectionLabel";

describe("SectionLabel", () => {
  it("prefixes the label with the section number", () => {
    render(<SectionLabel section="journey">Career</SectionLabel>);
    expect(screen.getByText("Career")).toHaveTextContent("03Career");
  });
});
