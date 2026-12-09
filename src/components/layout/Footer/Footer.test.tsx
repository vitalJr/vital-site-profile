import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { profile } from "@/data/profile";
import pt from "@/i18n/dictionaries/pt";
import Footer from "./Footer";

describe("Footer", () => {
  it("shows the copyright year from `now` and a translated back-to-top link", () => {
    render(<Footer t={pt.footer} now={new Date("2031-05-01")} />);
    expect(screen.getByRole("contentinfo")).toHaveTextContent(`© 2031 ${profile.fullName}`);
    expect(screen.getByRole("link", { name: pt.footer.backToTop })).toHaveAttribute("href", "#top");
  });
});
