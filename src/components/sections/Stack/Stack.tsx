import { coreStack, skills } from "@/data/profile";
import type { Dictionary } from "@/i18n/dictionaries";
import { cx, revealDelay } from "@/lib/style";
import SectionHead from "@/components/ui/SectionHead";
import styles from "./Stack.module.css";

export default function Stack({ t }: { t: Dictionary }) {
  const s = t.stack;
  return (
    <section id="stack" className="section">
      <div className="container">
        <SectionHead
          section="stack"
          label={s.label}
          title={
            <>
              {s.title[0]}
              <br />
              <span className="serif muted">{s.title[1]}</span>
            </>
          }
          aside={<p>{s.aside}</p>}
        />

        <div className={styles.core} data-reveal>
          <h3 className={cx("mono", styles.coreLabel)}>
            <span className="accent" aria-hidden>
              ★
            </span>{" "}
            {s.core}
          </h3>
          <ul className={styles.coreList} aria-label={s.core}>
            {coreStack.map((c) => (
              <li key={c.name} className={styles.coreItem}>
                <span className={styles.coreName}>{c.name}</span>
                <span className={cx("mono muted", styles.coreNote)}>{s.notes[c.noteId]}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.stack}>
          {skills.map((group, i) => (
            <div key={group.id} className={styles.cell} data-reveal style={revealDelay(i * 70)}>
              <div className={styles.head}>
                <span className="mono accent">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.groups[group.id]}</h3>
                <span className="mono muted">{group.items.length}</span>
              </div>
              <ul className={styles.items}>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
