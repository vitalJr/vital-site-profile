import { describe, expect, it } from "vitest";
import { duration, formatMonthYear, parseMonthYear, yearsSince } from "./utils";

describe("parseMonthYear", () => {
  it("parses MM/YYYY into the first day of that month", () => {
    const d = parseMonthYear("05/2023");
    expect([d.getFullYear(), d.getMonth(), d.getDate()]).toEqual([2023, 4, 1]);
  });
});

describe("formatMonthYear", () => {
  it("formats a date and treats null as Present", () => {
    expect(formatMonthYear("05/2023")).toBe("May 2023");
    expect(formatMonthYear(null)).toBe("Present");
  });

  it("localises the month and the present label", () => {
    expect(formatMonthYear("05/2023", "pt-PT")).toBe("05/2023"); // CLDR pt-PT short pattern is MM/y
    expect(formatMonthYear(null, "pt-PT", "Presente")).toBe("Presente");
  });
});

describe("duration", () => {
  it.each([
    ["01/2020", "01/2020", "1 mo"], // same month is at least 1 month
    ["01/2020", "06/2020", "5 mo"],
    ["01/2020", "01/2021", "1 yr"],
    ["03/2021", "05/2023", "2 yrs 2 mo"],
  ])("%s → %s = %s", (start, end, expected) => {
    expect(duration(start, end)).toBe(expected);
  });

  it("accepts localised units", () => {
    expect(duration("03/2021", "05/2023", undefined, { yr: "ano", yrs: "anos", mo: "m" })).toBe("2 anos 2 m");
  });

  it("uses `now` for ongoing roles", () => {
    expect(duration("05/2023", null, new Date(2026, 11, 8))).toBe("3 yrs 7 mo");
  });
});

describe("yearsSince", () => {
  it("counts whole years", () => {
    expect(yearsSince(new Date("2019-01-01"), new Date("2026-12-08"))).toBe(7);
    expect(yearsSince(new Date("2019-01-01"), new Date("2019-12-31"))).toBe(0);
  });
});
