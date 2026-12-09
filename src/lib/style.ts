import type { CSSProperties } from "react";

/** Staggers a `[data-reveal]` element's entrance animation (read by globals.css as `--d`). */
export function revealDelay(ms: number): CSSProperties {
  return { "--d": `${ms}ms` } as CSSProperties;
}

/** Joins class names, skipping falsy values: cx("a", cond && "b") */
export function cx(...names: (string | false | null | undefined)[]): string {
  return names.filter(Boolean).join(" ");
}
