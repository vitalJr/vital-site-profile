// Single source of truth for the page sections.
// Nav links, the "01 / 02 / …" labels and the expected render order all come from this list.
// Labels are translated in the dictionaries (`nav.labels`).

export const sections = ["about", "learning", "journey", "stack", "work", "contact"] as const;

export type SectionId = (typeof sections)[number];

/** Two-digit, 1-based position of a section, e.g. "03". */
export function sectionIndex(id: SectionId): string {
  const i = sections.indexOf(id);
  if (i === -1) throw new Error(`Unknown section "${id}"`);
  return String(i + 1).padStart(2, "0");
}
