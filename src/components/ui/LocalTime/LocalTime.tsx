"use client";

import { useLocalTime } from "@/hooks";

/** Live "HH:MM" in a time zone; `withZone` appends the zone abbreviation (WET / WEST). */
export default function LocalTime({ timeZone, withZone = false }: { timeZone: string; withZone?: boolean }) {
  const { time, zone } = useLocalTime(timeZone);
  return (
    <time suppressHydrationWarning>
      {withZone && zone ? `${zone} ` : ""}
      {time}
    </time>
  );
}
