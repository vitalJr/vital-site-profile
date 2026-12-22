import { coreStack, education, experience, learning, profile, skills } from "@/data/profile";
import { localeTags, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { duration, formatMonthYear } from "@/lib/utils";
import { cx } from "@/lib/style";
import PrintButton from "@/components/ui/PrintButton";
import styles from "./CvDocument.module.css";

type Props = { lang: Locale; t: Dictionary; siteUrl: string; now?: Date };

/** Printable CV generated from the same data as the site, so the two never drift apart. */
export default function CvDocument({ lang, t, siteUrl, now = new Date() }: Props) {
  const intl = localeTags[lang].intl;
  const month = (v: string | null) => formatMonthYear(v, intl, t.common.present);
  const site = siteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <main id="main" className={styles.page}>
      <div className={styles.toolbar}>
        <a href={`/${lang}`} className={cx("mono", styles.back)}>
          {t.cv.back}
        </a>
        <PrintButton label={t.cv.print} className="btn btn--sm btn--accent" />
      </div>

      <article className={styles.doc} aria-label={t.cv.title}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.name}>{profile.fullName}</h1>
            <p className={styles.role}>
              {t.profile.role} · {t.profile.focus}
            </p>
          </div>
          <address className={styles.contact} style={{ fontStyle: "normal" }}>
            <span>{profile.location}</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.linkedin}>linkedin.com/{profile.linkedinHandle}</a>
            <a href={siteUrl}>{site}</a>
          </address>
        </header>

        <section className={styles.section}>
          <h2>{t.cv.summary}</h2>
          {t.profile.summary.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>

        <section className={styles.section}>
          <h2>{t.cv.experience}</h2>
          {experience.map((role) => {
            const copy = t.journey.roles[role.id];
            return (
              <div key={role.id} className={styles.job}>
                <div className={styles.jobHead}>
                  <h3>{role.company}</h3>
                  <span className={styles.dates}>
                    {month(role.start)} – {month(role.end)} · {duration(role.start, role.end, now, t.common.units)}
                  </span>
                </div>
                <p className={styles.jobTitle}>
                  {copy.title} · {copy.location}
                </p>
                <ul>
                  {copy.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <p className={styles.stack}>{role.stack.join(" · ")}</p>
              </div>
            );
          })}
        </section>

        <section className={styles.section}>
          <h2>{t.cv.skills}</h2>
          <dl className={styles.skills}>
            <dt>{t.stack.core}</dt>
            <dd>{coreStack.map((c) => c.name).join(", ")}</dd>
            {skills.map((g) => (
              <div key={g.id} style={{ display: "contents" }}>
                <dt>{t.stack.groups[g.id]}</dt>
                <dd>{g.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={styles.section}>
          <h2>{t.cv.education}</h2>
          <p>
            {t.profile.degree} — {education.school}, {education.year}
          </p>
        </section>

        <section className={styles.section}>
          <h2>{t.cv.languages}</h2>
          <p>
            {profile.languages
              .map(
                (l) =>
                  `${t.profile.languages[l.id as keyof typeof t.profile.languages]} (${t.profile.levels[l.level]})`,
              )
              .join(" · ")}
          </p>
        </section>

        <section className={styles.section}>
          <h2>{t.cv.learning}</h2>
          <p>
            {t.learning.field}:{" "}
            {learning.courses
              .filter((course) => course.status === "in-progress")
              .map((course) => course.title)
              .join("; ")}
          </p>
        </section>
      </article>
    </main>
  );
}
