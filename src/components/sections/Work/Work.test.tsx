import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { projects } from "@/data/profile";
import en from "@/i18n/dictionaries/en";
import Work from "./Work";

describe("Work", () => {
  it("renders a card per project with translated copy", () => {
    render(<Work lang="en" t={en} />);
    for (const p of projects)
      expect(screen.getByRole("heading", { name: en.work.projects[p.slug].title })).toBeInTheDocument();
  });

  it("only turns projects with somewhere to go into links", () => {
    render(<Work lang="en" t={en} />);
    const linkable = projects.filter((p) => p.caseStudy || "href" in p).length;
    const cardLinks = screen.queryAllByRole("link").filter((a) => !a.getAttribute("href")?.startsWith("mailto:"));
    expect(cardLinks).toHaveLength(linkable);
  });
});
