import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { skills } from "@/data/profile";
import Marquee from "./Marquee";

describe("Marquee", () => {
  it("renders every skill twice (seamless loop), hiding the copy from screen readers", () => {
    render(<Marquee label="Technologies" />);
    const total = skills.flatMap((s) => s.items).length;
    const items = screen.getAllByTestId("marquee-item");
    expect(items).toHaveLength(total * 2);
    expect(items.filter((el) => el.getAttribute("aria-hidden") === "true")).toHaveLength(total);
  });
});
