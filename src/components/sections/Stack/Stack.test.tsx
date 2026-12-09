import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { coreStack, skills } from "@/data/profile";
import en from "@/i18n/dictionaries/en";
import Stack from "./Stack";

describe("Stack", () => {
  it("highlights the core stack", () => {
    render(<Stack t={en} />);
    const core = screen.getByRole("list", { name: en.stack.core });
    for (const c of coreStack) expect(within(core).getByText(c.name)).toBeInTheDocument();
  });

  it("renders a group per skill category", () => {
    render(<Stack t={en} />);
    for (const g of skills) expect(screen.getByRole("heading", { name: en.stack.groups[g.id] })).toBeInTheDocument();
  });
});
