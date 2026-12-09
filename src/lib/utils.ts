export function parseMonthYear(value: string): Date {
  const [m, y] = value.split("/").map(Number);
  return new Date(y, m - 1, 1);
}

/** "05/2023" → "May 2023" (or "mai. 2023" for pt-PT). `null` → `presentLabel`. */
export function formatMonthYear(value: string | null, intlLocale = "en-GB", presentLabel = "Present"): string {
  if (!value) return presentLabel;
  return parseMonthYear(value).toLocaleDateString(intlLocale, { month: "short", year: "numeric" });
}

export type DurationUnits = { yr: string; yrs: string; mo: string };
const EN_UNITS: DurationUnits = { yr: "yr", yrs: "yrs", mo: "mo" };

export function duration(start: string, end: string | null, now = new Date(), units: DurationUnits = EN_UNITS): string {
  const s = parseMonthYear(start);
  const e = end ? parseMonthYear(end) : now;
  const months = Math.max(1, (e.getFullYear() - s.getFullYear()) * 12 + (e.getMonth() - s.getMonth()));
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts: string[] = [];
  if (y) parts.push(`${y} ${y > 1 ? units.yrs : units.yr}`);
  if (m) parts.push(`${m} ${units.mo}`);
  return parts.join(" ");
}

export function yearsSince(date: Date, now = new Date()): number {
  return Math.floor((now.getTime() - date.getTime()) / (365.25 * 24 * 3600 * 1000));
}
