import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useLockBodyScroll } from "./useLockBodyScroll";

describe("useLockBodyScroll", () => {
  it("locks while true and restores on unlock / unmount", () => {
    const { rerender, unmount } = renderHook(({ locked }) => useLockBodyScroll(locked), {
      initialProps: { locked: false },
    });
    expect(document.body.style.overflow).toBe("");

    rerender({ locked: true });
    expect(document.body.style.overflow).toBe("hidden");

    rerender({ locked: false });
    expect(document.body.style.overflow).toBe("");

    rerender({ locked: true });
    unmount();
    expect(document.body.style.overflow).toBe("");
  });
});
