import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { proxy } from "./proxy";

const run = (path: string, acceptLanguage?: string) =>
  proxy(
    new NextRequest(new URL(path, "https://example.dev"), {
      headers: acceptLanguage ? { "accept-language": acceptLanguage } : {},
    }),
  );

describe("proxy", () => {
  it("leaves localised URLs alone", () => {
    expect(run("/en")).toBeUndefined();
    expect(run("/pt/cv")).toBeUndefined();
  });

  it("redirects / to the preferred language", () => {
    expect(run("/", "pt-PT,pt;q=0.9")?.headers.get("location")).toBe("https://example.dev/pt");
    expect(run("/")?.headers.get("location")).toBe("https://example.dev/en");
  });

  it("keeps the path and query when adding the locale", () => {
    expect(run("/cv?print=1", "en-US")?.headers.get("location")).toBe("https://example.dev/en/cv?print=1");
  });
});
