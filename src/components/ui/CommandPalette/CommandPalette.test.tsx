import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import en from "@/i18n/dictionaries/en";
import { profile } from "@/data/profile";
import CommandPalette from "./CommandPalette";
import { routerMock } from "@/test/mocks";

const setup = () => {
  const user = userEvent.setup();
  render(<CommandPalette lang="en" t={en.palette} sectionLabels={en.nav.labels} />);
  const dialog = document.querySelector("dialog")!;
  return { user, dialog };
};

describe("CommandPalette", () => {
  it("opens with the trigger button and with ⌘K", async () => {
    const { user, dialog } = setup();
    expect(dialog.open).toBe(false);

    await user.click(screen.getByRole("button", { name: new RegExp(en.palette.open) }));
    expect(dialog.open).toBe(true);

    await user.keyboard("{Meta>}k{/Meta}");
    expect(dialog.open).toBe(false);
    await user.keyboard("{Control>}k{/Control}");
    expect(dialog.open).toBe(true);
  });

  it("filters commands by the query", async () => {
    const { user } = setup();
    await user.click(screen.getByRole("button", { name: new RegExp(en.palette.open) }));
    await user.type(screen.getByRole("combobox"), "linked");
    expect(screen.getAllByRole("option")).toHaveLength(1);
    expect(screen.getByRole("option")).toHaveTextContent(en.palette.linkedin);

    await user.clear(screen.getByRole("combobox"));
    await user.type(screen.getByRole("combobox"), "zzz");
    expect(screen.queryAllByRole("option")).toHaveLength(0);
    expect(screen.getByText(en.palette.empty)).toBeInTheDocument();
  });

  it("moves the selection with the arrow keys and runs it with Enter", async () => {
    const { user, dialog } = setup();
    await user.click(screen.getByRole("button", { name: new RegExp(en.palette.open) }));
    const options = () => screen.getAllByRole("option");
    expect(options()[0]).toHaveAttribute("aria-selected", "true");

    await user.keyboard("{ArrowDown}");
    expect(options()[1]).toHaveAttribute("aria-selected", "true");
    await user.keyboard("{ArrowUp}{ArrowUp}"); // wraps to the last option
    expect(options().at(-1)).toHaveAttribute("aria-selected", "true");

    await user.keyboard("{ArrowDown}{Enter}"); // first option = About
    expect(window.location.hash).toBe("#about");
    expect(dialog.open).toBe(false);
  });

  it("copies the email address", async () => {
    const { user } = setup();
    const writeText = vi.spyOn(navigator.clipboard, "writeText");
    await user.click(screen.getByRole("button", { name: new RegExp(en.palette.open) }));
    await user.click(screen.getByRole("option", { name: new RegExp(en.palette.copyEmail) }));
    expect(writeText).toHaveBeenCalledWith(profile.email);
    expect(screen.getByRole("status")).toHaveTextContent(en.palette.emailCopied);
  });

  it("navigates to the CV and to the other language with the router", async () => {
    const { user } = setup();
    await user.click(screen.getByRole("button", { name: new RegExp(en.palette.open) }));
    await user.click(screen.getByRole("option", { name: en.palette.viewCv }));
    expect(routerMock.push).toHaveBeenCalledWith("/en/cv");

    await user.click(screen.getByRole("button", { name: new RegExp(en.palette.open) }));
    await user.click(screen.getByRole("option", { name: new RegExp(en.palette.switchLanguage) }));
    expect(routerMock.push).toHaveBeenCalledWith("/pt");
  });
});
