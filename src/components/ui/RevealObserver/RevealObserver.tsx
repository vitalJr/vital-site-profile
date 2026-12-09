"use client";

import { useRevealOnScroll } from "@/hooks";

/** Adds `is-in` to every [data-reveal] element as it scrolls into view. Renders nothing. */
export default function RevealObserver() {
  useRevealOnScroll();
  return null;
}
