import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { learning, type Course } from "@/data/profile";
import en from "@/i18n/dictionaries/en";
import Learning from "./Learning";

describe("Learning", () => {
  it("shows the field, courses and topics", () => {
    render(<Learning lang="en" t={en} />);
    expect(screen.getByRole("heading", { name: en.learning.field })).toBeInTheDocument();
    for (const c of learning.courses) expect(screen.getByText(c.title)).toBeInTheDocument();
    for (const topic of learning.topics) expect(screen.getByText(topic)).toBeInTheDocument();
  });

  it("does not mention professional experience", () => {
    const { container } = render(<Learning lang="en" t={en} />);
    expect(container).not.toHaveTextContent(/alongside my role/i);
  });

  it("shows real progress when known, and a completed list", () => {
    const courses: Course[] = [
      { id: "a", title: "Course A", status: "in-progress", progress: 40 },
      { id: "b", title: "Course B", status: "completed", completedOn: "03/2026", url: "https://example.com" },
    ];
    render(<Learning lang="en" t={en} courses={courses} />);
    expect(screen.getByRole("progressbar", { name: "Course A" })).toHaveAttribute("aria-valuenow", "40");
    expect(screen.getByText("40% complete")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: en.learning.completedTitle })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Course B/ })).toHaveAttribute("href", "https://example.com");
    expect(screen.getByText("Mar 2026")).toBeInTheDocument();
  });

  it("hides the completed list when there is nothing completed", () => {
    render(<Learning lang="en" t={en} />);
    expect(screen.queryByRole("heading", { name: en.learning.completedTitle })).toBeNull();
  });
});
