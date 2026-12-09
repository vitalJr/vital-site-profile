import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useLocalTime } from "./useLocalTime";

describe("useLocalTime", () => {
  it("formats the time and zone name, and keeps ticking", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-07-01T10:05:00Z")); // Lisbon is UTC+1 (WEST) in summer

    const { result } = renderHook(() => useLocalTime("Europe/Lisbon", 15_000));
    expect(result.current).toEqual({ time: "11:05", zone: "WEST" });

    act(() => {
      vi.advanceTimersByTime(60_000);
    });
    expect(result.current.time).toBe("11:06");
  });

  it("reports WET in winter", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-15T09:30:00Z"));
    const { result } = renderHook(() => useLocalTime("Europe/Lisbon"));
    expect(result.current).toEqual({ time: "09:30", zone: "WET" });
  });
});
