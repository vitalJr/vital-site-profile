import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import styles from "./NotFoundView.module.css";

export default function NotFoundView({ lang, t }: { lang: Locale; t: Dictionary["notFound"] }) {
  return (
    <main id="main" className={styles.page}>
      <div className={styles.glow} aria-hidden />
      <div>
        <p className={styles.code} aria-hidden>
          404
        </p>
        <h1 className={styles.title}>{t.title}</h1>
        <p className={styles.body}>{t.body}</p>
        <Link href={`/${lang}`} className="btn btn--accent">
          {t.home} <span aria-hidden>→</span>
        </Link>
      </div>
    </main>
  );
}
