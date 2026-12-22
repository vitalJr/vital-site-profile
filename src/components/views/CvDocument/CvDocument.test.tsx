import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { experience, profile } from "@/data/profile";
import en from "@/i18n/dictionaries/en";
import pt from "@/i18n/dictionaries/pt";
import CvDocument from "./CvDocument";

const props = { siteUrl: "https://example.dev/", now: new Date("2026-12-08") };

describe("CvDocument", () => {
  it("renders the person, every role and the contact details", () => {
    render(<CvDocument lang="en" t={en} {...props} />);
    expect(screen.getByRole("heading", { level: 1, name: profile.fullName })).toBeInTheDocument();
    for (const r of experience) expect(screen.getByRole("heading", { name: r.company })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: profile.email })).toHaveAttribute("href", `mailto:${profile.email}`);
    expect(screen.getByRole("link", { name: "example.dev" })).toBeInTheDocument();
  });

  it("offers printing and a way back", () => {
    render(<CvDocument lang="pt" t={pt} {...props} />);
    expect(screen.getByRole("button", { name: pt.cv.print })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: pt.cv.back })).toHaveAttribute("href", "/pt");
    expect(screen.getByRole("heading", { name: pt.cv.experience })).toBeInTheDocument();
  });

  it("never lists Java", () => {
    const { container } = render(<CvDocument lang="en" t={en} {...props} />);
    expect(container.textContent).not.toMatch(/\bJava\b/);
  });

  it("lists only the courses in progress under currently learning", () => {
    render(<CvDocument lang="en" t={en} {...props} />);
    const learningSection = screen.getByRole("heading", { name: en.cv.learning }).closest("section");
    expect(learningSection).toHaveTextContent("Generative AI for NodeJs: OpenAI, LangChain - TypeScript");
    expect(learningSection).not.toHaveTextContent("AI Coder: Complete Claude Code & Coding Agents Course");
  });
});
