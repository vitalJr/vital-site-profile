"use client";

import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/hooks";
import { cx } from "@/lib/style";
import styles from "./Spotlight.module.css";

/** Cursor-following glow + grid that lives behind the hero. */
export default function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const coarsePointer = useMediaQuery("(pointer: coarse)");
  const animate = !reducedMotion && !coarsePointer;

  useEffect(() => {
    const el = ref.current;
    if (!el || !animate) return;

    let raf = 0;
    let visible = true;
    let tx = 0.7,
      ty = 0.35,
      x = tx,
      y = ty;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width;
      ty = (e.clientY - r.top) / r.height;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    };
    const loop = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.setProperty("--mx", `${(x * 100).toFixed(2)}%`);
      el.style.setProperty("--my", `${(y * 100).toFixed(2)}%`);
      // Stop the loop once the glow has caught up with the cursor.
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(loop) : 0;
    };

    // Pause entirely while the hero is off-screen.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(el);

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [animate]);

  return (
    <div ref={ref} className={styles.spotlight} aria-hidden>
      <div className={styles.grid} />
      <div className={styles.glow} />
      <div className={cx(styles.orb, styles.orbA)} />
      <div className={cx(styles.orb, styles.orbB)} />
    </div>
  );
}
