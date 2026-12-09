import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { sectionIndex } from "@/config/sections";
import { profile } from "@/data/profile";
import en from "@/i18n/dictionaries/en";
import Contact from "./Contact";

describe("Contact", () => {
  it("uses the section number from the config", () => {
    render(<Contact lang="en" t={en} />);
    expect(screen.getByText(en.contact.label)).toHaveTextContent(`${sectionIndex("contact")}${en.contact.label}`);
  });

  it("offers email, LinkedIn and the CV page", () => {
    render(<Contact lang="en" t={en} />);
    expect(screen.getByRole("button", { name: new RegExp(profile.email) })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /linkedin/i })).toHaveAttribute("href", profile.linkedin);
    expect(screen.getByRole("link", { name: new RegExp(en.contact.viewCv) })).toHaveAttribute("href", "/en/cv");
  });

  it("shows the contact form only when enabled", () => {
    const { rerender } = render(<Contact lang="en" t={en} />);
    expect(screen.queryByRole("form")).toBeNull();
    rerender(<Contact lang="en" t={en} formEnabled />);
    expect(screen.getByRole("form", { name: en.contact.form.title })).toBeInTheDocument();
  });
});
