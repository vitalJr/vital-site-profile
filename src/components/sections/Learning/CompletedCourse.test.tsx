import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Course } from "@/data/profile";
import en from "@/i18n/dictionaries/en";
import pt from "@/i18n/dictionaries/pt";
import CompletedCourse from "./CompletedCourse";

function renderCompletedCourse(course: Course, lang: "en" | "pt" = "en") {
  const learningText = lang === "en" ? en.learning : pt.learning;
  return render(
    <ul>
      <CompletedCourse lang={lang} course={course} learningText={learningText} />
    </ul>,
  );
}

describe("CompletedCourse", () => {
  it("shows the completed status with the localised date", () => {
    renderCompletedCourse({ id: "a", title: "Course A", status: "completed", completedOn: "12/2026" }, "pt");
    expect(screen.getByText("Concluído · 12/2026")).toBeInTheDocument();
  });

  it("shows only the status when the completion date is unknown", () => {
    renderCompletedCourse({ id: "a", title: "Course A", status: "completed" });
    expect(screen.getByText(en.learning.completed)).toBeInTheDocument();
    expect(screen.queryByText(/·/)).toBeNull();
  });

  it("lists the skills in data order, named by the visible label", () => {
    renderCompletedCourse({
      id: "a",
      title: "Course A",
      status: "completed",
      skills: ["git-docker", "hooks-automation"],
    });
    expect(screen.getByText(en.learning.skillsLabel)).toBeVisible();
    const skillList = screen.getByRole("list", { name: en.learning.skillsLabel });
    expect(
      within(skillList)
        .getAllByRole("listitem")
        .map((skillItem) => skillItem.textContent),
    ).toEqual([en.learning.skills["git-docker"], en.learning.skills["hooks-automation"]]);
  });

  it("skips skill ids without copy instead of rendering an empty item", () => {
    renderCompletedCourse({ id: "a", title: "Course A", status: "completed", skills: ["unknown-skill"] });
    expect(screen.queryByRole("list", { name: en.learning.skillsLabel })).toBeNull();
  });

  it("links the title when the course has a url", () => {
    renderCompletedCourse({ id: "a", title: "Course A", status: "completed", url: "https://example.com" });
    expect(screen.getByRole("link", { name: /Course A/ })).toHaveAttribute("href", "https://example.com");
  });
});
