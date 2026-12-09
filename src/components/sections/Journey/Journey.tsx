import { education, experience } from "@/data/profile";
import { localeTags, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { duration, formatMonthYear } from "@/lib/utils";
import { cx } from "@/lib/style";
import SectionHead from "@/components/ui/SectionHead";
import styles from "./Journey.module.css";

type Props = { lang: Locale; t: Dictionary; now?: Date };

export default function Journey({ lang, t, now = new Date() }: Props) {
  const j = t.journey;
  const intl = localeTags[lang].intl;
  const month = (v: string | null) => formatMonthYear(v, intl, t.common.present);

  return (
    <section id="journey" className="section">
      <div className="container">
        <SectionHead
          section="journey"
          label={j.label}
          title={
            <>
              {j.title[0]}
              <br />
              <span className="serif muted">{j.title[1]}</span>
            </>
          }
          aside={<p>{j.aside}</p>}
        />

        <ol className={styles.timeline}>
          {experience.map((role, i) => {
            const current = role.end === null;
            const copy = j.roles[role.id];
            return (
              <li key={role.id} className={cx(styles.role, current && styles.current)} data-reveal>
                <div className={styles.when}>
                  <span className={cx("mono", styles.years)}>
                    {role.start.split("/")[1]}
                    <span className="muted"> — {role.end ? role.end.split("/")[1] : t.common.now}</span>
                  </span>
                  <span className={cx("mono muted", styles.dur)}>
                    {month(role.start)} – {month(role.end)} · {duration(role.start, role.end, now, t.common.units)}
                  </span>
                </div>

                <div className={styles.node} aria-hidden>
                  <span />
                </div>

                <div className={styles.card}>
                  <div className={styles.head}>
                    <div>
                      <h3 className={styles.company}>{role.company}</h3>
                      <p className={styles.title}>
                        {copy.title} <span className="muted">· {copy.location}</span>
                      </p>
                    </div>
                    <span className={cx("mono", styles.index)}>
                      {current ? (
                        <span className="tag tag--accent">
                          <span className="dot dot--live" /> {t.common.current}
                        </span>
                      ) : (
                        String(experience.length - i).padStart(2, "0")
                      )}
                    </span>
                  </div>
                  <ul className={styles.list}>
                    {copy.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <div className="chips">
                    {role.stack.map((s) => (
                      <span key={s} className="chip">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            );
          })}

          <li className={cx(styles.role, styles.edu)} data-reveal>
            <div className={styles.when}>
              <span className={cx("mono", styles.years)}>{education.year}</span>
              <span className={cx("mono muted", styles.dur)}>{j.graduated}</span>
            </div>
            <div className={styles.node} aria-hidden>
              <span />
            </div>
            <div className={styles.card}>
              <div className={styles.head}>
                <div>
                  <h3 className={styles.company}>{education.school}</h3>
                  <p className={styles.title}>{t.profile.degree}</p>
                </div>
                <span className={cx("mono muted", styles.index)}>EDU</span>
              </div>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
