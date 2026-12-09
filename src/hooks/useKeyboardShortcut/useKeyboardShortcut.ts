import { useEffect, useEffectEvent } from "react";

/**
 * Calls `handler` on ⌘+key (macOS) or Ctrl+key (elsewhere), e.g. useKeyboardShortcut("k", openPalette).
 * The browser default (e.g. focusing the address bar) is prevented.
 */
export function useKeyboardShortcut(key: string, handler: () => void, enabled = true): void {
  const onShortcut = useEffectEvent(handler);

  useEffect(() => {
    if (!enabled) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === key.toLowerCase()) {
        e.preventDefault();
        onShortcut();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [key, enabled]);
}
