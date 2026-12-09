import { education, experience, principleIds, profile } from "@/data/profile";
import type { Dictionary } from "@/i18n/dictionaries";
import { parseMonthYear, yearsSince } from "@/lib/utils";
import { cx, revealDelay } from "@/lib/style";
import SectionHead from "@/components/ui/SectionHead";
import styles from "./About.module.css";

type Props = { t: Dictionary; now?: Date };

export default function About({ t, now = new Date() }: Props) {
  const a = t.about;
  const stats = [
    { value: `${yearsSince(parseMonthYear(profile.careerStart), now)}+`, label: a.stats.years },
    { value: `${experience.length}`, label: a.stats.companies },
    { value: `${new Set(experience.map((e) => e.country)).size}`, label: a.stats.countries },
    { value: `${profile.appStoresShipped}`, label: a.stats.stores },
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHead
          section="about"
          label={a.label}
          title={
            <>
              {a.title[0]}
              <br />
              <span className="serif muted">{a.title[1]}</span> {a.title[2]}
            </>
          }
        />

        <div className={styles.about}>
          <div>
            <p className={styles.lead} data-reveal>
              {a.lead[0]}
              <mark>{a.lead[1]}</mark>
              {a.lead[2]}
            </p>
            {t.profile.summary.map((p, i) => (
              <p key={i} className={styles.p} data-reveal style={revealDelay(80 * (i + 1))}>
                {p}
              </p>
            ))}

            <div className={styles.facts} data-reveal>
              <div>
                <span className={cx("mono muted", styles.factLabel)}>{a.education}</span>
                <p>
                  {t.profile.degree}
                  <br />
                  <span className="muted">
                    {education.school} · {education.year}
                  </span>
                </p>
              </div>
              <div>
                <span className={cx("mono muted", styles.factLabel)}>{a.languages}</span>
                <p>
                  {profile.languages.map((l) => (
                    <span key={l.id} className={styles.lang}>
                      {t.profile.languages[l.id as keyof typeof t.profile.languages]}{" "}
                      <em>{t.profile.levels[l.level]}</em>
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>

          <div className={styles.stats}>
            {stats.map((s, i) => (
              <div key={s.label} className={styles.stat} data-reveal style={revealDelay(i * 90)}>
                <span className={styles.value}>{s.value}</span>
                <span className={styles.label}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.principles}>
          {principleIds.map((id, i) => (
            <article key={id} className={styles.principle} data-reveal style={revealDelay(i * 100)}>
              <span className="mono accent">{String(i + 1).padStart(2, "0")}</span>
              <h3>{a.principles[id].title}</h3>
              <p>{a.principles[id].body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
