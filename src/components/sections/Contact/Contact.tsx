import { profile } from "@/data/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { cx } from "@/lib/style";
import SectionLabel from "@/components/ui/SectionLabel";
import CopyEmail from "@/components/ui/CopyEmail";
import ContactForm from "@/components/ui/ContactForm";
import styles from "./Contact.module.css";

type Props = { lang: Locale; t: Dictionary; formEnabled?: boolean };

export default function Contact({ lang, t, formEnabled = false }: Props) {
  const c = t.contact;
  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.glow} aria-hidden />
      <div className="container">
        <SectionLabel section="contact">{c.label}</SectionLabel>
        <h2 className={styles.title} data-reveal>
          {c.title[0]}
          <br />
          <span className="serif accent">{c.title[1]}</span>
        </h2>
        <p className={styles.sub} data-reveal>
          {c.sub}
        </p>

        <div className={styles.grid} data-reveal>
          <CopyEmail email={profile.email} copyLabel={c.copy} copiedLabel={c.copied} />
          <a className={styles.link} href={profile.linkedin} target="_blank" rel="noreferrer">
            <span className={cx("mono muted", styles.linkLabel)}>{c.linkedin}</span>
            <span className={styles.linkValue}>{profile.linkedinHandle}</span>
            <i aria-hidden>↗</i>
          </a>
          <a className={styles.link} href={`/${lang}/cv`}>
            <span className={cx("mono muted", styles.linkLabel)}>{c.resume}</span>
            <span className={styles.linkValue}>{c.viewCv}</span>
            <i aria-hidden>→</i>
          </a>
        </div>

        {formEnabled && <ContactForm t={c.form} />}
      </div>
    </section>
  );
}
