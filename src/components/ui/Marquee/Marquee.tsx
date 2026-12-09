import { skills } from "@/data/profile";
import styles from "./Marquee.module.css";

export default function Marquee({ label }: { label: string }) {
  const items = skills.flatMap((s) => s.items);
  const row = [...items, ...items]; // duplicated for a seamless loop
  return (
    <div className={styles.marquee} aria-label={label}>
      <div className={styles.track}>
        {row.map((item, i) => (
          <span key={i} className={styles.item} aria-hidden={i >= items.length} data-testid="marquee-item">
            {item}
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
