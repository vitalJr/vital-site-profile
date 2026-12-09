import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MockIntersectionObserver } from "@/test/mocks";
import Spotlight from "./Spotlight";

describe("Spotlight", () => {
  it("is decorative and hidden from assistive tech", () => {
    const { container } = render(<Spotlight />);
    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
  });

  it("watches its own visibility and cleans up on unmount", () => {
    const { unmount } = render(<Spotlight />);
    const io = MockIntersectionObserver.instances[0];
    expect(io.observed.size).toBe(1);
    unmount();
    expect(io.disconnected).toBe(true);
  });
});
