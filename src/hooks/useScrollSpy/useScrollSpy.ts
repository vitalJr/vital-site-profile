import { useEffect, useState } from "react";

/**
 * Returns the id of the element currently crossing the middle band of the viewport.
 * `ids` should be a stable (module-level or memoised) array.
 */
export function useScrollSpy(ids: readonly string[], rootMargin = "-45% 0px -50% 0px"): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [ids, rootMargin]);

  return active;
}
