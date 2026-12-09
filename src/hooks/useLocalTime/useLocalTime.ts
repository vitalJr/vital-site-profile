import { useEffect, useMemo, useState } from "react";

export const LOCAL_TIME_PLACEHOLDER = { time: "--:--", zone: "" };

/**
 * Current "HH:MM" in `timeZone` plus its short zone name (e.g. "WET" / "WEST"), refreshed every `intervalMs`.
 * Starts with a placeholder so server and first client render match (no hydration mismatch).
 */
export function useLocalTime(timeZone: string, intervalMs = 15_000): { time: string; zone: string } {
  const [value, setValue] = useState(LOCAL_TIME_PLACEHOLDER);
  const formatter = useMemo(
    () => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone, timeZoneName: "short" }),
    [timeZone],
  );

  useEffect(() => {
    const tick = () => {
      const parts = formatter.formatToParts(new Date());
      const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? "";
      setValue({ time: `${get("hour")}:${get("minute")}`, zone: get("timeZoneName") });
    };
    tick();
    const id = setInterval(tick, intervalMs);
    return () => clearInterval(id);
  }, [formatter, intervalMs]);

  return value;
}
