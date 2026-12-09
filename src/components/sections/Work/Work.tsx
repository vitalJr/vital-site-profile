import { profile, projects } from "@/data/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { revealDelay } from "@/lib/style";
import SectionHead from "@/components/ui/SectionHead";
import ProjectCard from "@/components/ui/ProjectCard";
import styles from "./Work.module.css";

export default function Work({ lang, t }: { lang: Locale; t: Dictionary }) {
  const w = t.work;
  return (
    <section id="work" className="section">
      <div className="container">
        <SectionHead
          section="work"
          label={w.label}
          title={
            <>
              {w.title[0]} <span className="serif muted">{w.title[1]}</span>
            </>
          }
          aside={
            <p>
              {w.aside}{" "}
              <a href={`mailto:${profile.email}`} className="link">
                {w.askMe}
              </a>
              .
            </p>
          }
        />

        <ul className={styles.work}>
          {projects.map((p, i) => (
            <li key={p.slug} data-reveal style={revealDelay(i * 100)}>
              <ProjectCard project={p} index={i} lang={lang} copy={w.projects[p.slug]} t={w} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
