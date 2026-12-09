import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import LocalTime from "./LocalTime";

describe("LocalTime", () => {
  it("renders the time in the given zone", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-15T09:30:00Z")); // Lisbon is UTC+0 in winter
    render(<LocalTime timeZone="Europe/Lisbon" />);
    expect(screen.getByText("09:30")).toBeInTheDocument();
  });

  it("can prefix the zone abbreviation", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-07-01T10:05:00Z"));
    render(<LocalTime timeZone="Europe/Lisbon" withZone />);
    expect(screen.getByText("WEST 11:05")).toBeInTheDocument();
  });
});
