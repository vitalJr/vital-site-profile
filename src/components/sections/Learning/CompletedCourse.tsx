import type { CSSProperties } from "react";
import type { Course } from "@/data/profile";
import { localeTags, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatMonthYear } from "@/lib/utils";
import { cx } from "@/lib/style";
import CourseTitle from "./CourseTitle";
import styles from "./Learning.module.css";

type Props = { lang: Locale; course: Course; learningText: Dictionary["learning"] };

const SKILL_COLUMNS = 2;

/** Skill text by id; ids without copy are skipped (the compile-time check in i18n/dictionaries prevents that). */
function getSkillTexts(skillIds: readonly string[], skillTextById: Readonly<Record<string, string>>): string[] {
  return skillIds.flatMap((skillId) => (Object.hasOwn(skillTextById, skillId) ? [skillTextById[skillId]] : []));
}

function CompletedCheckIcon() {
  return (
    <span className={styles.checkIcon} aria-hidden>
      <svg
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2.5 6.2 5 8.6l4.5-5" />
      </svg>
    </span>
  );
}

/** A "recently completed" course: title, "✓ Completed · date" and, when known, its skills. */
export default function CompletedCourse({ lang, course, learningText }: Props) {
  const completedOnLabel = course.completedOn && formatMonthYear(course.completedOn, localeTags[lang].intl);
  const skillTexts = getSkillTexts(course.skills ?? [], learningText.skills);
  const skillsLabelId = `learning-${course.id}-skills`;
  const skillListStyle: CSSProperties & Record<"--rows", number> = {
    "--rows": Math.ceil(skillTexts.length / SKILL_COLUMNS),
  };

  return (
    <li className={styles.completedCourse}>
      <div className={styles.completedHead}>
        <p className={styles.courseTitle}>
          <CourseTitle course={course} />
        </p>
        <span className={cx("mono muted", styles.completedStatus)}>
          <CompletedCheckIcon />
          <span>
            {learningText.completed}
            {completedOnLabel && ` · ${completedOnLabel}`}
          </span>
        </span>
      </div>
      {skillTexts.length > 0 && (
        <>
          <p id={skillsLabelId} className={cx("mono", styles.skillsLabel)}>
            {learningText.skillsLabel}
          </p>
          <ul className={styles.skills} aria-labelledby={skillsLabelId} style={skillListStyle}>
            {skillTexts.map((skillText) => (
              <li key={skillText}>{skillText}</li>
            ))}
          </ul>
        </>
      )}
    </li>
  );
}
