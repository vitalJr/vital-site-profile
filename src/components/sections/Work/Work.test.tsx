import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { projects } from "@/data/profile";
import en from "@/i18n/dictionaries/en";
import pt from "@/i18n/dictionaries/pt";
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

  it("only promises a case study on planned cards (BR-008)", () => {
    render(<Work lang="en" t={en} />);
    const plannedProjectCount = projects.filter((project) => project.status === "planned").length;
    expect(screen.getAllByText(en.work.comingSoon)).toHaveLength(plannedProjectCount);
  });

  it.each([
    ["en", en],
    ["pt", pt],
  ] as const)("shows Prosa first with its image, summary and technologies in %s (FR-002)", (lang, dictionary) => {
    render(<Work lang={lang} t={dictionary} />);
    const [firstProjectCard] = screen.getAllByRole("listitem");
    const prosaCard = within(firstProjectCard);
    const prosaCopy = dictionary.work.projects.prosa;

    expect(prosaCard.getByRole("heading", { level: 3, name: "Prosa" })).toBeInTheDocument();
    expect(prosaCard.getByText(dictionary.work.status["in-progress"])).toBeInTheDocument();
    expect(prosaCard.getByText("2026")).toBeInTheDocument();
    expect(prosaCard.getByText(prosaCopy.summary)).toBeInTheDocument();
    expect(prosaCard.getByRole("img", { name: prosaCopy.imageAlt })).toBeInTheDocument();
    const technologyNames = ["React Native", "Expo", "Firebase", "TypeScript"];
    const technologyChips = technologyNames.map((technologyName) => prosaCard.getByText(technologyName));
    technologyChips.slice(1).forEach((technologyChip, chipIndex) => {
      expect(technologyChips[chipIndex].compareDocumentPosition(technologyChip)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    });
    expect(prosaCard.queryByRole("link")).toBeNull();
    for (const footerText of [dictionary.work.comingSoon, dictionary.work.viewCaseStudy, dictionary.work.visit])
      expect(prosaCard.queryByText(footerText)).toBeNull();
  });
});
