import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import pt from "@/i18n/dictionaries/pt";
import NotFoundView from "./NotFoundView";

describe("NotFoundView", () => {
  it("explains the error and links home in the right language", () => {
    render(<NotFoundView lang="pt" t={pt.notFound} />);
    expect(screen.getByRole("heading", { level: 1, name: pt.notFound.title })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: new RegExp(pt.notFound.home) })).toHaveAttribute("href", "/pt");
  });
});
