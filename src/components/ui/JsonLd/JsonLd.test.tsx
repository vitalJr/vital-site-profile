import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import JsonLd from "./JsonLd";

describe("JsonLd", () => {
  it("renders escaped JSON in an ld+json script", () => {
    const { container } = render(<JsonLd data={{ name: "<b>Vital</b>" }} />);
    const script = container.querySelector('script[type="application/ld+json"]')!;
    expect(script.innerHTML).toBe('{"name":"\\u003cb>Vital\\u003c/b>"}');
    expect(JSON.parse(script.innerHTML)).toEqual({ name: "<b>Vital</b>" });
  });
});
