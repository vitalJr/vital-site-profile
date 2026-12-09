import type { Project } from "@/data/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { cx } from "@/lib/style";
import styles from "./CaseStudy.module.css";

type Content = NonNullable<Dictionary["work"]["caseStudies"][string]>;
type Props = {
  lang: Locale;
  project: Project;
  copy: { title: string; summary: string };
  content: Content;
  t: Dictionary["work"];
};

export default function CaseStudy({ lang, project, copy, content, t }: Props) {
  return (
    <main id="main" className={styles.page}>
      <a href={`/${lang}#work`} className={cx("mono", styles.back)}>
        {t.back}
      </a>
      <h1 className={styles.title}>{copy.title}</h1>
      <p className={styles.intro}>{content.intro}</p>
      <div className="chips">
        {project.tags.map((tag) => (
          <span key={tag} className="chip">
            {tag}
          </span>
        ))}
      </div>
      {content.sections.map((s) => (
        <section key={s.heading} className={styles.section}>
          <h2>{s.heading}</h2>
          {s.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>
      ))}
    </main>
  );
}
