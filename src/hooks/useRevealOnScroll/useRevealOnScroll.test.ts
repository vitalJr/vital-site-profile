import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MockIntersectionObserver } from "@/test/mocks";
import { useRevealOnScroll } from "./useRevealOnScroll";

afterEach(() => {
  document.body.innerHTML = "";
});

describe("useRevealOnScroll", () => {
  it("adds the class when an element enters the viewport, then stops observing it", () => {
    document.body.innerHTML = `<div data-reveal id="x"></div>`;
    renderHook(() => useRevealOnScroll());
    const el = document.getElementById("x")!;
    const io = MockIntersectionObserver.instances[0];

    expect(el).not.toHaveClass("is-in");
    act(() => io.trigger(el));
    expect(el).toHaveClass("is-in");
    expect(io.observed.has(el)).toBe(false);
  });

  it("reveals everything immediately without IntersectionObserver", () => {
    document.body.innerHTML = `<div data-reveal id="x"></div>`;
    vi.unstubAllGlobals(); // jsdom has no IntersectionObserver of its own
    expect("IntersectionObserver" in window).toBe(false);
    renderHook(() => useRevealOnScroll());
    expect(document.getElementById("x")).toHaveClass("is-in");
  });
});
