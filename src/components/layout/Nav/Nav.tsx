"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { sections } from "@/config/sections";
import type { Locale } from "@/i18n/config";
import { otherLocale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { useEscapeKey, useLockBodyScroll, useMediaQuery, useScrolled, useScrollSpy } from "@/hooks";
import { cx } from "@/lib/style";
import LocalTime from "@/components/ui/LocalTime";
import CommandPalette from "@/components/ui/CommandPalette";
import styles from "./Nav.module.css";

type Props = {
  lang: Locale;
  t: Dictionary["nav"];
  role: string;
  palette: Dictionary["palette"];
};

export default function Nav({ lang, t, role, palette }: Props) {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(24);
  const pastHero = useScrolled(200);
  const spied = useScrollSpy(sections);
  const isMobile = useMediaQuery("(max-width: 900px)");

  // Derived during render — no extra state or effect needed.
  const active = pastHero ? spied : null;
  const close = () => setOpen(false);
  const other = otherLocale(lang);

  useLockBodyScroll(open);
  useEscapeKey(close, open);

  return (
    <header className={cx(styles.nav, scrolled && styles.scrolled, open && styles.open)}>
      <div className={cx("container", styles.inner)}>
        <a href="#top" className={styles.brand} onClick={close}>
          <span className={styles.mark} aria-hidden>
            VC
          </span>
          <span className={styles.name}>
            {profile.name}
            <span className={styles.role}>{role}</span>
          </span>
        </a>

        {/* On mobile the closed menu is invisible, so `inert` also removes it from keyboard focus. */}
        <nav id="primary-nav" className={styles.links} aria-label={t.primary} inert={isMobile && !open}>
          {sections.map((id, i) => (
            <a
              key={id}
              href={`#${id}`}
              className={cx(active === id && styles.active)}
              aria-current={active === id ? "location" : undefined}
              onClick={close}
            >
              <span className={styles.idx}>{String(i + 1).padStart(2, "0")}</span>
              {t.labels[id]}
            </a>
          ))}
        </nav>

        <div className={styles.meta}>
          <span className={cx("mono", styles.clock)} title={t.localTime}>
            <LocalTime timeZone={profile.timezone} withZone />
          </span>
          <CommandPalette lang={lang} t={palette} sectionLabels={t.labels} />
          <a
            href={`/${other}`}
            hrefLang={other}
            lang={other}
            className={styles.lang}
            aria-label={`${t.switchLanguageShort} — ${t.switchLanguage}`}
            title={t.switchLanguage}
          >
            {t.switchLanguageShort}
          </a>
          <a href={`mailto:${profile.email}`} className="btn btn--sm btn--accent">
            {t.talk}
          </a>
          <button
            type="button"
            className={styles.toggle}
            aria-label={open ? t.closeMenu : t.openMenu}
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
