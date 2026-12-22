import type { Course } from "@/data/profile";

/** A course title, linked to the course page when it has a url. */
export default function CourseTitle({ course }: { course: Course }) {
  return course.url ? (
    <a href={course.url} target="_blank" rel="noreferrer">
      {course.title} <span aria-hidden>↗</span>
    </a>
  ) : (
    <>{course.title}</>
  );
}
