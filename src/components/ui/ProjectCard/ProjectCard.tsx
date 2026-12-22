import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { cx } from "@/lib/style";
import styles from "./ProjectCard.module.css";

/** Matches the card widths of the Work grid (3 / 2 / 1 columns); the phone is ~38% of the card. */
const PROJECT_IMAGE_SIZES = "(max-width: 640px) 36vw, (max-width: 1080px) 19vw, 160px";

type ProjectCopy = { title: string; summary: string; imageAlt?: string };

type Props = {
  project: Project;
  index: number;
  lang: Locale;
  copy: ProjectCopy;
  t: Dictionary["work"];
};

type CardBodyProps = Omit<Props, "lang"> & { cta?: string };

function CardVisual({ project, index, copy }: Pick<Props, "project" | "index" | "copy">) {
  const projectImage = project.image;
  return (
    <div className={styles.visual}>
      <div aria-hidden>
        <span className={styles.num}>{String(index + 1).padStart(2, "0")}</span>
        {!projectImage && (
          <div className={styles.lines}>
            <i />
            <i />
            <i />
          </div>
        )}
      </div>
      {projectImage && (
        <div className={styles.phone}>
          <Image
            className={styles.screenshot}
            src={projectImage.src}
            width={projectImage.width}
            height={projectImage.height}
            alt={copy.imageAlt ?? ""}
            sizes={PROJECT_IMAGE_SIZES}
            loading="lazy"
          />
        </div>
      )}
    </div>
  );
}

function CardBody({ project, index, copy, t, cta }: CardBodyProps) {
  return (
    <>
      <CardVisual project={project} index={index} copy={copy} />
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
        {cta && <span className={cx("mono", styles.cta)}>{cta}</span>}
      </div>
    </>
  );
}

/**
 * A portfolio card. Three variants, chosen from the data:
 * internal case study (Next <Link>), external project (<a target=_blank>), or a card with nothing to open (<article>).
 * The footer only promises what exists: "coming soon" for planned projects, nothing for ones in progress or live.
 */
export default function ProjectCard({ project, index, lang, copy, t }: Props) {
  const cardBodyProps = { project, index, copy, t };

  if (project.caseStudy) {
    return (
      <Link href={`/${lang}/work/${project.slug}`} className={cx(styles.project, styles.link)}>
        <CardBody {...cardBodyProps} cta={t.viewCaseStudy} />
      </Link>
    );
  }
  if (project.href) {
    return (
      <a href={project.href} target="_blank" rel="noreferrer" className={cx(styles.project, styles.link)}>
        <CardBody {...cardBodyProps} cta={t.visit} />
      </a>
    );
  }
  return (
    <article className={styles.project}>
      <CardBody {...cardBodyProps} cta={project.status === "planned" ? t.comingSoon : undefined} />
    </article>
  );
}
