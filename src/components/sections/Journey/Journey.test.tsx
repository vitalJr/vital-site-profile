import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { education, experience } from "@/data/profile";
import en from "@/i18n/dictionaries/en";
import pt from "@/i18n/dictionaries/pt";
import Journey from "./Journey";

const now = new Date("2026-12-08");

describe("Journey", () => {
  it("lists every role plus education, and nothing about learning", () => {
    render(<Journey lang="en" t={en} now={now} />);
    const timeline = screen.getAllByRole("list")[0]; // the <ol>; nested <ul>s are the highlights
    expect(timeline.tagName).toBe("OL");
    expect(timeline.children).toHaveLength(experience.length + 1);
    expect(timeline).toHaveTextContent(education.school);
    expect(timeline).not.toHaveTextContent(/learning/i);
  });

  it("marks only the current role as Current", () => {
    render(<Journey lang="en" t={en} now={now} />);
    expect(screen.getAllByText(en.common.current)).toHaveLength(experience.filter((r) => r.end === null).length);
  });

  it("localises dates and durations", () => {
    render(<Journey lang="pt" t={pt} now={now} />);
    expect(screen.getByText(/2 anos 2 m/)).toBeInTheDocument(); // Celfocus 03/2021 → 05/2023
    expect(screen.getAllByText(/Presente/).length).toBeGreaterThan(0);
  });
});
