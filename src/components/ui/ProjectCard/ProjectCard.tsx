import Link from "next/link";
import type { Project } from "@/data/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { cx } from "@/lib/style";
import styles from "./ProjectCard.module.css";

type Props = {
  project: Project;
  index: number;
  lang: Locale;
  copy: { title: string; summary: string };
  t: Dictionary["work"];
};

function CardBody({ project, index, copy, t, cta }: Omit<Props, "lang"> & { cta: string }) {
  return (
    <>
      <div className={styles.visual} aria-hidden>
        <span className={styles.num}>{String(index + 1).padStart(2, "0")}</span>
        <div className={styles.lines}>
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className={styles.body}>
        <div className={cx("mono", styles.meta)}>
          <span className={cx("tag", project.status === "live" && "tag--accent")}>
            <span className={cx("dot", project.status !== "planned" && "dot--live")} />
            {t.status[project.status]}
          </span>
          {project.year && <span className="muted">{project.year}</span>}
        </div>
        <h3 className={styles.title}>{copy.title}</h3>
        <p className={styles.summary}>{copy.summary}</p>
        <div className="chips">
          {project.tags.map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
        </div>
        <span className={cx("mono", styles.cta)}>{cta}</span>
      </div>
    </>
  );
}

/**
 * A portfolio card. Three variants, chosen from the data:
 * internal case study (Next <Link>), external project (<a target=_blank>), or "coming soon" (<article>).
 */
export default function ProjectCard({ project, index, lang, copy, t }: Props) {
  const body = { project, index, copy, t };

  if (project.caseStudy) {
    return (
      <Link href={`/${lang}/work/${project.slug}`} className={cx(styles.project, styles.link)}>
        <CardBody {...body} cta={t.viewCaseStudy} />
      </Link>
    );
  }
  if (project.href) {
    return (
      <a href={project.href} target="_blank" rel="noreferrer" className={cx(styles.project, styles.link)}>
        <CardBody {...body} cta={t.visit} />
      </a>
    );
  }
  return (
    <article className={styles.project}>
      <CardBody {...body} cta={t.comingSoon} />
    </article>
  );
}
