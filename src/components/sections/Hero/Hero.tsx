import { Fragment } from "react";
import { experience, profile } from "@/data/profile";
import { format, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { parseMonthYear, yearsSince } from "@/lib/utils";
import { cx, revealDelay } from "@/lib/style";
import Spotlight from "@/components/ui/Spotlight";
import styles from "./Hero.module.css";

type Props = { lang: Locale; t: Dictionary; now?: Date };

/** Renders `["a", "b"]` as syntax-highlighted string literals. */
function StringArray({ items }: { items: readonly string[] }) {
  return (
    <>
      [
      {items.map((item, i) => (
        <Fragment key={item}>
          {i > 0 && ", "}
          <span className={styles.s}>&quot;{item}&quot;</span>
        </Fragment>
      ))}
      ]
    </>
  );
}

export default function Hero({ lang, t, now = new Date() }: Props) {
  const years = yearsSince(parseMonthYear(profile.careerStart), now);
  const current = experience[0];
  const city = profile.location.split(",")[0];

  return (
    <section id="top" className={styles.hero}>
      <Spotlight />
      <div className={cx("container", styles.inner)}>
        <div className={cx("mono", styles.top)} data-reveal>
          <span className="tag">
            <span className="dot dot--live" /> {profile.available ? t.hero.available : t.hero.booked}
          </span>
          <span className={styles.coords}>
            {profile.coords} — {profile.location}
          </span>
        </div>

        <div className={styles.grid}>
          <div>
            <p className={cx("mono", styles.eyebrow)} data-reveal>
              <span className="accent">/</span> {profile.name} — {t.profile.role}
            </p>
            <h1 className={styles.title}>
              <span className="line" data-reveal>
                <span>{t.profile.headline[0]}</span>
              </span>
              <span className="line" data-reveal style={revealDelay(120)}>
                <span className="serif accent">{t.profile.headline[1]}</span>
              </span>
            </h1>
            <p className={styles.intro} data-reveal style={revealDelay(220)}>
              {t.profile.intro}
            </p>
            <div className={styles.ctas} data-reveal style={revealDelay(320)}>
              <a href="#journey" className="btn btn--accent">
                {t.hero.explore} <span aria-hidden>↓</span>
              </a>
              <a href={`/${lang}/cv`} className="btn btn--ghost">
                {t.hero.viewCv} <span aria-hidden>→</span>
              </a>
            </div>
          </div>

          <div className={styles.terminal} data-reveal style={revealDelay(260)} aria-hidden>
            <div className={styles.bar}>
              <span />
              <span />
              <span />
              <em className="mono">vital.config.ts</em>
            </div>
            <pre className={cx("mono", styles.code)}>
              <code>
                <span className={styles.k}>export const</span> <span className={styles.v}>vital</span> = {"{"}
                {"\n"} role: <span className={styles.s}>&quot;{t.profile.role}&quot;</span>,{"\n"} based:{" "}
                <span className={styles.s}>
                  &quot;{city}, {current.country}&quot;
                </span>
                ,{"\n"} now: <span className={styles.s}>&quot;{current.company}&quot;</span>,{"\n"} stack:{" "}
                <StringArray items={profile.terminal.stack} />,{"\n"} mobile:{" "}
                <StringArray items={profile.terminal.mobile} />,{"\n"} tested: <span className={styles.k}>true</span>,
                {"\n"} learning: <span className={styles.s}>&quot;{t.learning.field}&quot;</span>,{"\n"} years:{" "}
                <span className={styles.n}>{years}</span>,{"\n"}
                {"}"} <span className={styles.k}>satisfies</span> <span className={styles.v}>Engineer</span>;{"\n"}
                {"\n"}
                <span className={styles.c}>{t.hero.compiled}</span>
                <span className={styles.caret} />
              </code>
            </pre>
          </div>
        </div>

        <dl className={styles.meta} data-reveal style={revealDelay(420)}>
          <div>
            <dt className="mono">{t.hero.meta.based}</dt>
            <dd>{profile.location}</dd>
          </div>
          <div>
            <dt className="mono">{t.hero.meta.experience}</dt>
            <dd>{format(t.hero.yearsValue, { n: years })}</dd>
          </div>
          <div>
            <dt className="mono">{t.hero.meta.focus}</dt>
            <dd>{t.profile.focus}</dd>
          </div>
          <div>
            <dt className="mono">{t.hero.meta.currently}</dt>
            <dd>{current.company}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
