import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import en from "@/i18n/dictionaries/en";
import pt from "@/i18n/dictionaries/pt";
import type { Project } from "@/data/profile";
import ProjectCard from "./ProjectCard";

const projectCopy = { title: "My project", summary: "Summary", imageAlt: "Sign-in screen of My project" };
const plannedProject: Project = { slug: "prosa", tags: ["React"], status: "planned", caseStudy: false };
const projectImage = { src: "/images/projects/prosa-login.webp", width: 780, height: 1200 };
const allFooterTexts = [en.work.comingSoon, en.work.viewCaseStudy, en.work.visit];

const renderCard = (project: Project, dictionary = en) =>
  render(<ProjectCard project={project} index={0} lang="en" copy={projectCopy} t={dictionary.work} />);

describe("ProjectCard", () => {
  it("renders a non-link card with the coming-soon footer for planned projects (FR-003)", () => {
    renderCard(plannedProject);
    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.getByRole("heading", { name: "My project" })).toBeInTheDocument();
    expect(screen.getByText(en.work.comingSoon)).toBeInTheDocument();
    expect(screen.getByText(en.work.status.planned)).toBeInTheDocument();
  });

  it.each(["in-progress", "live"] as const)(
    "renders no footer when a %s project has nothing to open (FR-003)",
    (status) => {
      renderCard({ ...plannedProject, status });
      for (const footerText of allFooterTexts) expect(screen.queryByText(footerText)).toBeNull();
      expect(screen.getByText(en.work.status[status])).toBeInTheDocument();
    },
  );

  it("links to the internal case study when there is one (FR-003)", () => {
    renderCard({ ...plannedProject, caseStudy: true, status: "live" });
    expect(screen.getByRole("link")).toHaveAttribute("href", "/en/work/prosa");
    expect(screen.getByText(en.work.viewCaseStudy)).toBeInTheDocument();
  });

  it("opens external projects in a new tab (FR-003)", () => {
    renderCard({ ...plannedProject, status: "in-progress", href: "https://example.com" });
    const projectLink = screen.getByRole("link");
    expect(projectLink).toHaveAttribute("href", "https://example.com");
    expect(projectLink).toHaveAttribute("target", "_blank");
    expect(screen.getByText(en.work.visit)).toBeInTheDocument();
  });

  it("shows the localised footer in Portuguese", () => {
    renderCard(plannedProject, pt);
    expect(screen.getByText(pt.work.comingSoon)).toBeInTheDocument();
  });

  it("shows the project image with its alt text and real size, outside the decoration (FR-001)", () => {
    renderCard({ ...plannedProject, image: projectImage });
    const screenshot = screen.getByRole("img", { name: projectCopy.imageAlt });
    expect(screenshot).toHaveAttribute("width", "780");
    expect(screenshot).toHaveAttribute("height", "1200");
    expect(screenshot).toHaveAttribute("loading", "lazy");
    expect(screenshot.closest("[aria-hidden]")).toBeNull();
    expect(screen.getByText("01").closest("[aria-hidden]")).not.toBeNull();
  });

  it("keeps the decorative visual and renders no image when the project has none (FR-001)", () => {
    const { container } = renderCard(plannedProject);
    expect(screen.queryByRole("img")).toBeNull();
    expect(container.querySelector("img")).toBeNull();
    expect(screen.getByText("01").closest("[aria-hidden]")).not.toBeNull();
  });

  it.each([
    ["case study", { caseStudy: true, status: "live" }],
    ["external", { href: "https://example.com" }],
    ["no link", {}],
  ] as const)("shows the image in the %s variant (FR-001)", (_variantName, variantFields) => {
    renderCard({ ...plannedProject, ...variantFields, image: projectImage });
    expect(screen.getByRole("img", { name: projectCopy.imageAlt })).toBeInTheDocument();
  });
});
