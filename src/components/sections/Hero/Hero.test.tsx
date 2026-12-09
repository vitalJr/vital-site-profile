import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { experience, profile } from "@/data/profile";
import en from "@/i18n/dictionaries/en";
import pt from "@/i18n/dictionaries/pt";
import Hero from "./Hero";

const now = new Date("2026-12-08");

describe("Hero", () => {
  it("renders the headline as the page h1", () => {
    render(<Hero lang="en" t={en} now={now} />);
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveTextContent(en.profile.headline[0]);
    expect(h1).toHaveTextContent(en.profile.headline[1]);
  });

  it("links to the localised CV page and shows the current company", () => {
    render(<Hero lang="pt" t={pt} now={now} />);
    expect(screen.getByRole("link", { name: new RegExp(pt.hero.viewCv) })).toHaveAttribute("href", "/pt/cv");
    expect(screen.getByText(experience[0].company, { selector: "dd" })).toBeInTheDocument();
  });

  it("computes years of experience from the career start", () => {
    render(<Hero lang="en" t={en} now={now} />);
    expect(screen.getByText("7+ years")).toBeInTheDocument();
  });

  it("builds the code card from data", () => {
    const { container } = render(<Hero lang="en" t={en} now={now} />);
    const code = container.querySelector("code")!;
    for (const s of [...profile.terminal.stack, ...profile.terminal.mobile]) expect(code).toHaveTextContent(s);
    expect(code).toHaveTextContent(`"Porto, ${experience[0].country}"`);
  });
});
