import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import PrintButton from "./PrintButton";

describe("PrintButton", () => {
  it("opens the print dialog", async () => {
    const print = vi.fn();
    vi.stubGlobal("print", print);
    render(<PrintButton label="Print" />);
    await userEvent.setup().click(screen.getByRole("button", { name: "Print" }));
    expect(print).toHaveBeenCalledOnce();
  });
});
