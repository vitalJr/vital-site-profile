import { profile } from "@/data/profile";
import type { Dictionary } from "@/i18n/dictionaries";
import { cx } from "@/lib/style";
import LocalTime from "@/components/ui/LocalTime";
import styles from "./Footer.module.css";

export default function Footer({ t, now = new Date() }: { t: Dictionary["footer"]; now?: Date }) {
  return (
    <footer className={styles.footer}>
      <div className={cx("container mono", styles.inner)}>
        <span>
          © {now.getFullYear()} {profile.fullName}
        </span>
        <span className="muted">
          {profile.location} · <LocalTime timeZone={profile.timezone} />
        </span>
        <a href="#top" className={styles.top}>
          {t.backToTop}
        </a>
      </div>
      <div className={styles.giant} aria-hidden>
        {profile.name}
      </div>
    </footer>
  );
}
