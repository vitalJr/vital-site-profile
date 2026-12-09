import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import CopyEmail from "./CopyEmail";

describe("CopyEmail", () => {
  it("copies the email and announces it", async () => {
    const user = userEvent.setup();
    const writeText = vi.spyOn(navigator.clipboard, "writeText");
    render(<CopyEmail email="me@example.com" copyLabel="Click to copy" copiedLabel="Copied ✓" />);

    expect(screen.getByRole("status")).toHaveTextContent("Click to copy");
    await user.click(screen.getByRole("button"));

    expect(writeText).toHaveBeenCalledWith("me@example.com");
    expect(screen.getByRole("status")).toHaveTextContent("Copied ✓");
  });
});
