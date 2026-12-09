import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useScrolled } from "./useScrolled";

function scrollTo(y: number) {
  Object.defineProperty(window, "scrollY", { value: y, configurable: true });
  window.dispatchEvent(new Event("scroll"));
}

describe("useScrolled", () => {
  it("flips to true past the threshold and back", () => {
    scrollTo(0);
    const { result } = renderHook(() => useScrolled(24));
    expect(result.current).toBe(false);

    act(() => scrollTo(100));
    expect(result.current).toBe(true);

    act(() => scrollTo(10));
    expect(result.current).toBe(false);
  });
});
