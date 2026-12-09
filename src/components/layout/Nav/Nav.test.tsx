import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { sections } from "@/config/sections";
import en from "@/i18n/dictionaries/en";
import pt from "@/i18n/dictionaries/pt";
import Nav from "./Nav";

const renderNav = (lang: "en" | "pt" = "en") => {
  const t = lang === "en" ? en : pt;
  return render(<Nav lang={lang} t={t.nav} role={t.profile.role} palette={t.palette} />);
};

describe("Nav", () => {
  it("renders one numbered, translated link per section, in config order", () => {
    renderNav("pt");
    const nav = screen.getByRole("navigation", { name: pt.nav.primary });
    const links = Array.from(nav.querySelectorAll("a"));
    expect(links.map((a) => a.getAttribute("href"))).toEqual(sections.map((id) => `#${id}`));
    expect(links[0]).toHaveTextContent(`01${pt.nav.labels.about}`);
  });

  it("links to the other language", () => {
    renderNav("en");
    const link = screen.getByRole("link", { name: new RegExp(en.nav.switchLanguage) });
    expect(link).toHaveAttribute("href", "/pt");
    expect(link).toHaveAttribute("hreflang", "pt");
  });

  it("opens, locks scroll, and closes on Escape", async () => {
    const user = userEvent.setup();
    renderNav();
    const toggle = screen.getByRole("button", { name: en.nav.openMenu });

    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(toggle).toHaveAccessibleName(en.nav.closeMenu);
    expect(document.body.style.overflow).toBe("hidden");

    await user.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: en.nav.openMenu })).toHaveAttribute("aria-expanded", "false");
    expect(document.body.style.overflow).toBe("");
  });
});
