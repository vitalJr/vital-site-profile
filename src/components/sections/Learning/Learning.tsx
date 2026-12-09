import { learning, type Course } from "@/data/profile";
import { format, localeTags, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatMonthYear } from "@/lib/utils";
import { cx } from "@/lib/style";
import SectionHead from "@/components/ui/SectionHead";
import styles from "./Learning.module.css";

type Props = { lang: Locale; t: Dictionary; courses?: readonly Course[] };

function CourseTitle({ course }: { course: Course }) {
  return course.url ? (
    <a href={course.url} target="_blank" rel="noreferrer">
      {course.title} <span aria-hidden>↗</span>
    </a>
  ) : (
    <>{course.title}</>
  );
}

/** "What I'm studying now" — deliberately separate from professional experience. */
export default function Learning({ lang, t, courses = learning.courses }: Props) {
  const l = t.learning;
  const inProgress = courses.filter((c) => c.status === "in-progress");
  const completed = courses.filter((c) => c.status === "completed");

  return (
    <section id="learning" className="section">
      <div className="container">
        <SectionHead
          section="learning"
          label={l.label}
          title={
            <>
              {l.title[0]}
              <br />
              <span className="serif muted">{l.title[1]}</span>
            </>
          }
          aside={<p>{l.aside}</p>}
        />

        <div className={styles.card} data-reveal>
          <div className={styles.glow} aria-hidden />

          <div className={styles.top}>
            <span className="tag tag--accent">
              <span className="dot dot--live" /> {l.inProgress}
            </span>
            <span className="mono muted">{format(l.since, { year: learning.started })}</span>
          </div>

          <div className={styles.grid}>
            <div>
              <h3 className={styles.title}>{l.field}</h3>
              <p className={styles.desc}>{l.description}</p>
              <div className="chips">
                {learning.topics.map((topic) => (
                  <span key={topic} className="chip chip--accent">
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <ul className={styles.courses}>
              {inProgress.map((c) => (
                <li key={c.id} className={styles.course}>
                  <span className="mono muted">
                    {l.course}
                    {c.provider && ` · ${c.provider}`}
                  </span>
                  <p className={styles.courseTitle}>
                    <CourseTitle course={c} />
                  </p>
                  {c.progress === undefined ? (
                    <div className={styles.progress} aria-hidden>
                      <span className={cx(styles.bar, styles.indeterminate)} />
                    </div>
                  ) : (
                    <div
                      className={styles.progress}
                      role="progressbar"
                      aria-label={c.title}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={c.progress}
                    >
                      <span className={styles.bar} style={{ width: `${c.progress}%` }} />
                    </div>
                  )}
                  <span className="mono accent">
                    {c.progress === undefined ? l.inProgress : format(l.progress, { n: c.progress })}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {completed.length > 0 && (
            <div className={styles.completed}>
              <h4>{l.completedTitle}</h4>
              <ul>
                {completed.map((c) => (
                  <li key={c.id}>
                    <CourseTitle course={c} />
                    {c.completedOn && (
                      <span className="mono muted">{formatMonthYear(c.completedOn, localeTags[lang].intl)}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
