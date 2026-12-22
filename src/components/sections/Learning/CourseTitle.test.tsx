import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import CourseTitle from "./CourseTitle";

describe("CourseTitle", () => {
  it("renders plain text without a url", () => {
    render(<CourseTitle course={{ id: "a", title: "Course A", status: "in-progress" }} />);
    expect(screen.getByText("Course A")).toBeInTheDocument();
    expect(screen.queryByRole("link")).toBeNull();
  });

  it("links to the course in a new tab when it has a url", () => {
    render(<CourseTitle course={{ id: "a", title: "Course A", status: "in-progress", url: "https://example.com" }} />);
    const courseLink = screen.getByRole("link", { name: /Course A/ });
    expect(courseLink).toHaveAttribute("href", "https://example.com");
    expect(courseLink).toHaveAttribute("target", "_blank");
  });
});
