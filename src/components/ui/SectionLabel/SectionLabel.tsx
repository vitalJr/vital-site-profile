import { sectionIndex, type SectionId } from "@/config/sections";
import { cx } from "@/lib/style";
import styles from "./SectionLabel.module.css";

/** "03 ──── Career journey" — the numbered eyebrow above every section title. */
export default function SectionLabel({ section, children }: { section: SectionId; children: React.ReactNode }) {
  return (
    <div className={cx("mono", styles.label)} data-reveal>
      <span className="accent">{sectionIndex(section)}</span>
      <span className={styles.rule} />
      {children}
    </div>
  );
}
