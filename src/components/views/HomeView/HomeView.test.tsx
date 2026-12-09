import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { sections } from "@/config/sections";
import en from "@/i18n/dictionaries/en";
import pt from "@/i18n/dictionaries/pt";
import HomeView from "./HomeView";

describe("HomeView", () => {
  it("renders the sections in the same order as the nav config", () => {
    const { container } = render(<HomeView lang="en" t={en} />);
    const rendered = Array.from(container.querySelectorAll("main > section[id]"))
      .map((el) => el.id)
      .filter((id) => (sections as readonly string[]).includes(id));
    expect(rendered).toEqual([...sections]);
  });

  it("has exactly one h1 and a footer landmark", () => {
    const { container } = render(<HomeView lang="en" t={en} />);
    expect(container.querySelectorAll("h1")).toHaveLength(1);
    expect(container.querySelector("footer")).not.toBeNull();
  });

  it("renders fully in Portuguese", () => {
    const { container } = render(<HomeView lang="pt" t={pt} />);
    expect(container).toHaveTextContent(pt.profile.headline[1]);
    expect(container).toHaveTextContent(pt.journey.title[0]);
    expect(container).not.toHaveTextContent(en.journey.title[0]);
  });
});
