import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import en from "@/i18n/dictionaries/en";
import type { Project } from "@/data/profile";
import ProjectCard from "./ProjectCard";

const copy = { title: "My project", summary: "Summary" };
const base = { slug: "my-project", tags: ["React"], status: "planned", caseStudy: false } as const;
const renderCard = (project: object) =>
  render(<ProjectCard project={project as Project} index={0} lang="en" copy={copy} t={en.work} />);

describe("ProjectCard", () => {
  it("renders a non-link card when there is nothing to open", () => {
    renderCard(base);
    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.getByRole("heading", { name: "My project" })).toBeInTheDocument();
    expect(screen.getByText(en.work.comingSoon)).toBeInTheDocument();
    expect(screen.getByText(en.work.status.planned)).toBeInTheDocument();
  });

  it("links to the internal case study when there is one", () => {
    renderCard({ ...base, caseStudy: true, status: "live" });
    expect(screen.getByRole("link")).toHaveAttribute("href", "/en/work/my-project");
    expect(screen.getByText(en.work.viewCaseStudy)).toBeInTheDocument();
  });

  it("opens external projects in a new tab", () => {
    renderCard({ ...base, href: "https://example.com" });
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "https://example.com");
    expect(link).toHaveAttribute("target", "_blank");
  });
});
