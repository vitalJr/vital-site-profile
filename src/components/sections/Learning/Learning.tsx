import { learning, type Course } from "@/data/profile";
import { format, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { cx } from "@/lib/style";
import SectionHead from "@/components/ui/SectionHead";
import CompletedCourse from "./CompletedCourse";
import CourseTitle from "./CourseTitle";
import styles from "./Learning.module.css";

type Props = { lang: Locale; t: Dictionary; courses?: readonly Course[] };

/** "What I'm studying now" — deliberately separate from professional experience. */
export default function Learning({ lang, t, courses = learning.courses }: Props) {
  const learningText = t.learning;
  const inProgressCourses = courses.filter((course) => course.status === "in-progress");
  const completedCourses = courses.filter((course) => course.status === "completed");

  return (
    <section id="learning" className="section">
      <div className="container">
        <SectionHead
          section="learning"
          label={learningText.label}
          title={
            <>
              {learningText.title[0]}
              <br />
              <span className="serif muted">{learningText.title[1]}</span>
            </>
          }
          aside={<p>{learningText.aside}</p>}
        />

        <div className={styles.card} data-reveal>
          <div className={styles.glow} aria-hidden />

          <div className={styles.top}>
            <span className="tag tag--accent">
              <span className="dot dot--live" /> {learningText.inProgress}
            </span>
            <span className="mono muted">{format(learningText.since, { year: learning.started })}</span>
          </div>

          <div className={styles.grid}>
            <div>
              <h3 className={styles.title}>{learningText.field}</h3>
              <p className={styles.desc}>{learningText.description}</p>
              <div className="chips">
                {learning.topics.map((topic) => (
                  <span key={topic} className="chip chip--accent">
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <ul className={styles.courses}>
              {inProgressCourses.map((course) => (
                <li key={course.id} className={styles.course}>
                  <span className="mono muted">
                    {learningText.course}
                    {course.provider && ` · ${course.provider}`}
                  </span>
                  <p className={styles.courseTitle}>
                    <CourseTitle course={course} />
                  </p>
                  {course.progress === undefined ? (
                    <div className={styles.progress} aria-hidden>
                      <span className={cx(styles.bar, styles.indeterminate)} />
                    </div>
                  ) : (
                    <div
                      className={styles.progress}
                      role="progressbar"
                      aria-label={course.title}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={course.progress}
                    >
                      <span className={styles.bar} style={{ width: `${course.progress}%` }} />
                    </div>
                  )}
                  <span className="mono accent">
                    {course.progress === undefined
                      ? learningText.inProgress
                      : format(learningText.progress, { n: course.progress })}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {completedCourses.length > 0 && (
            <div className={styles.completed}>
              <h4>{learningText.completedTitle}</h4>
              <ul>
                {completedCourses.map((course) => (
                  <CompletedCourse key={course.id} lang={lang} course={course} learningText={learningText} />
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
