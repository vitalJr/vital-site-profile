import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { experience, principleIds, profile } from "@/data/profile";
import en from "@/i18n/dictionaries/en";
import pt from "@/i18n/dictionaries/pt";
import About from "./About";

describe("About", () => {
  it("renders the numbered section heading", () => {
    render(<About t={en} />);
    expect(screen.getByText(en.about.label).closest("div")).toHaveTextContent("01About");
  });

  it("renders every principle", () => {
    render(<About t={en} />);
    for (const id of principleIds)
      expect(screen.getByRole("heading", { name: en.about.principles[id].title })).toBeInTheDocument();
  });

  it("derives the stats from data", () => {
    render(<About t={en} now={new Date("2026-12-08")} />);
    const stat = (label: string) => screen.getByText(label).previousElementSibling;
    expect(stat(en.about.stats.years)).toHaveTextContent("7+");
    expect(stat(en.about.stats.companies)).toHaveTextContent(String(experience.length));
    expect(stat(en.about.stats.countries)).toHaveTextContent(String(new Set(experience.map((e) => e.country)).size));
    expect(stat(en.about.stats.stores)).toHaveTextContent(String(profile.appStoresShipped));
  });

  it("is translated", () => {
    render(<About t={pt} />);
    expect(screen.getByText(pt.profile.degree)).toBeInTheDocument();
    expect(screen.getByText("Português")).toBeInTheDocument();
  });
});
