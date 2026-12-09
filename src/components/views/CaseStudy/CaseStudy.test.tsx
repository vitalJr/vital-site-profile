import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import en from "@/i18n/dictionaries/en";
import { projects } from "@/data/profile";
import CaseStudy from "./CaseStudy";

describe("CaseStudy", () => {
  it("renders the write-up sections", () => {
    const content = {
      intro: "How we shipped it.",
      sections: [
        { heading: "Problem", body: ["It was slow."] },
        { heading: "Result", body: ["It is fast.", "Users are happy."] },
      ],
    };
    render(
      <CaseStudy lang="en" project={projects[0]} copy={{ title: "Case", summary: "" }} content={content} t={en.work} />,
    );
    expect(screen.getByRole("heading", { level: 1, name: "Case" })).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toEqual(["Problem", "Result"]);
    expect(screen.getByRole("link", { name: en.work.back })).toHaveAttribute("href", "/en#work");
  });
});
