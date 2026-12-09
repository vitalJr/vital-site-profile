import { useEffect, useEffectEvent } from "react";

/**
 * Calls `handler` when Escape is pressed while `enabled` is true.
 * `useEffectEvent` lets the handler read the latest props/state without re-subscribing.
 */
export function useEscapeKey(handler: () => void, enabled = true): void {
  const onEscape = useEffectEvent(handler);

  useEffect(() => {
    if (!enabled) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onEscape();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [enabled]);
}
