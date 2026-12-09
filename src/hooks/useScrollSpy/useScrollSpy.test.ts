import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { MockIntersectionObserver } from "@/test/mocks";
import { useScrollSpy } from "./useScrollSpy";

const ids = ["a", "b"] as const;

afterEach(() => {
  document.body.innerHTML = "";
});

describe("useScrollSpy", () => {
  it("returns the id of the intersecting section", () => {
    document.body.innerHTML = `<section id="a"></section><section id="b"></section>`;
    const { result } = renderHook(() => useScrollSpy(ids));
    expect(result.current).toBeNull();

    const io = MockIntersectionObserver.instances[0];
    expect(io.observed.size).toBe(2);

    act(() => io.trigger(document.getElementById("b")!));
    expect(result.current).toBe("b");
  });

  it("disconnects on unmount", () => {
    const { unmount } = renderHook(() => useScrollSpy(ids));
    unmount();
    expect(MockIntersectionObserver.instances[0].disconnected).toBe(true);
  });
});
