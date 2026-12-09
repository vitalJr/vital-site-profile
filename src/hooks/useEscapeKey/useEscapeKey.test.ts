import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useEscapeKey } from "./useEscapeKey";

const press = (key: string) => document.dispatchEvent(new KeyboardEvent("keydown", { key }));

describe("useEscapeKey", () => {
  it("calls the handler on Escape only", () => {
    const handler = vi.fn();
    renderHook(() => useEscapeKey(handler));
    press("Enter");
    press("Escape");
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it("does nothing when disabled", () => {
    const handler = vi.fn();
    renderHook(() => useEscapeKey(handler, false));
    press("Escape");
    expect(handler).not.toHaveBeenCalled();
  });

  it("always calls the latest handler", () => {
    const first = vi.fn();
    const second = vi.fn();
    const { rerender } = renderHook(({ fn }) => useEscapeKey(fn), { initialProps: { fn: first } });
    rerender({ fn: second });
    press("Escape");
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledTimes(1);
  });
});
