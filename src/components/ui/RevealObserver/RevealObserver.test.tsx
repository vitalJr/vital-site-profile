import { act, render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MockIntersectionObserver } from "@/test/mocks";
import RevealObserver from "./RevealObserver";

describe("RevealObserver", () => {
  it("renders nothing and reveals [data-reveal] elements on intersection", () => {
    const { container } = render(
      <>
        <div data-reveal data-testid="r" />
        <RevealObserver />
      </>,
    );
    const el = container.querySelector("[data-reveal]")!;
    act(() => MockIntersectionObserver.instances[0].trigger(el));
    expect(el).toHaveClass("is-in");
  });
});
