import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useKeyboardShortcut } from "./useKeyboardShortcut";

const press = (init: KeyboardEventInit) => {
  const e = new KeyboardEvent("keydown", { cancelable: true, ...init });
  document.dispatchEvent(e);
  return e;
};

describe("useKeyboardShortcut", () => {
  it("fires on ⌘K and Ctrl+K and prevents the default", () => {
    const handler = vi.fn();
    renderHook(() => useKeyboardShortcut("k", handler));
    expect(press({ key: "k", metaKey: true }).defaultPrevented).toBe(true);
    press({ key: "K", ctrlKey: true });
    expect(handler).toHaveBeenCalledTimes(2);
  });

  it("ignores the plain key and other combos", () => {
    const handler = vi.fn();
    renderHook(() => useKeyboardShortcut("k", handler));
    press({ key: "k" });
    press({ key: "j", metaKey: true });
    press({ key: "k", metaKey: true, altKey: true });
    expect(handler).not.toHaveBeenCalled();
  });

  it("does nothing when disabled", () => {
    const handler = vi.fn();
    renderHook(() => useKeyboardShortcut("k", handler, false));
    press({ key: "k", metaKey: true });
    expect(handler).not.toHaveBeenCalled();
  });
});
