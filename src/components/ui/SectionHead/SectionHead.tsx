import type { SectionId } from "@/config/sections";
import { cx, revealDelay } from "@/lib/style";
import SectionLabel from "@/components/ui/SectionLabel";
import styles from "./SectionHead.module.css";

type Props = {
  /** Which section this heads — its number comes from `src/config/sections.ts`. */
  section: SectionId;
  label: string;
  title: React.ReactNode;
  aside?: React.ReactNode;
};

export default function SectionHead({ section, label, title, aside }: Props) {
  return (
    <div className={styles.shead}>
      <SectionLabel section={section}>{label}</SectionLabel>
      <div className={cx(styles.row, !aside && styles.solo)}>
        <h2 className={styles.title} data-reveal>
          {title}
        </h2>
        {aside && (
          <div className={styles.aside} data-reveal style={revealDelay(120)}>
            {aside}
          </div>
        )}
      </div>
    </div>
  );
}
