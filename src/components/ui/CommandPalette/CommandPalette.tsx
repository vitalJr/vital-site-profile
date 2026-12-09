"use client";

import { useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { profile } from "@/data/profile";
import { sections, type SectionId } from "@/config/sections";
import { otherLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { useCopyToClipboard, useKeyboardShortcut } from "@/hooks";
import styles from "./CommandPalette.module.css";

type Command = { id: string; group: "navigate" | "actions"; label: string; hint?: string };

type Props = {
  lang: Locale;
  t: Dictionary["palette"];
  sectionLabels: Record<SectionId, string>;
};

/** ⌘K / Ctrl+K command menu: jump to sections, copy the email, open the CV, switch language. */
export default function CommandPalette({ lang, t, sectionLabels }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const { copied, copy } = useCopyToClipboard();
  const listId = useId();
  const router = useRouter();

  const close = () => dialogRef.current?.close();
  const open = () => {
    setQuery("");
    setActiveIndex(0);
    dialogRef.current?.showModal();
    inputRef.current?.focus();
  };

  useKeyboardShortcut("k", () => (dialogRef.current?.open ? close() : open()));

  // Plain data — rendering reads no refs. Behaviour lives in `run`, an event handler.
  const commands: Command[] = [
    ...sections.map<Command>((id, i) => ({
      id: `go-${id}`,
      group: "navigate",
      label: sectionLabels[id],
      hint: String(i + 1).padStart(2, "0"),
    })),
    { id: "copy-email", group: "actions", label: t.copyEmail, hint: profile.email },
    { id: "cv", group: "actions", label: t.viewCv },
    { id: "linkedin", group: "actions", label: t.linkedin, hint: "↗" },
    { id: "language", group: "actions", label: t.switchLanguage, hint: otherLocale(lang).toUpperCase() },
  ];

  const run = (command: Command) => {
    if (command.id.startsWith("go-")) {
      close();
      window.location.hash = command.id.slice(3);
    } else if (command.id === "copy-email") {
      void copy(profile.email);
    } else if (command.id === "cv") {
      close();
      router.push(`/${lang}/cv`);
    } else if (command.id === "linkedin") {
      close();
      window.open(profile.linkedin, "_blank", "noopener,noreferrer");
    } else if (command.id === "language") {
      close();
      router.push(`/${otherLocale(lang)}`);
    }
  };

  const q = query.trim().toLowerCase();
  const results = q ? commands.filter((c) => c.label.toLowerCase().includes(q)) : commands;
  const active = results[Math.min(activeIndex, results.length - 1)];

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActiveIndex((i) => (Math.min(i, results.length - 1) + step + results.length) % Math.max(results.length, 1));
    } else if (e.key === "Enter" && active) {
      e.preventDefault();
      run(active);
    }
  };

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        onClick={open}
        aria-label={`${t.hint} — ${t.open}`}
        title={t.open}
        aria-haspopup="dialog"
      >
        {t.hint}
      </button>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label={t.open}
        onClick={(e) => e.target === e.currentTarget && close()} // click on the backdrop
      >
        <input
          className={styles.input}
          type="text"
          role="combobox"
          aria-expanded
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={active ? `${listId}-${active.id}` : undefined}
          placeholder={t.placeholder}
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0); // reset in the event handler, not in an effect
          }}
          onKeyDown={onKeyDown}
        />
        <ul id={listId} role="listbox" className={styles.list} aria-label={t.open}>
          {results.length === 0 && <li className={styles.empty}>{t.empty}</li>}
          {results.map((c, i) => (
            <li key={c.id} role="presentation">
              {(i === 0 || results[i - 1].group !== c.group) && (
                <div className={styles.group} aria-hidden>
                  {t.groups[c.group]}
                </div>
              )}
              <div
                id={`${listId}-${c.id}`}
                role="option"
                aria-selected={c === active}
                className={styles.option}
                onMouseMove={() => setActiveIndex(i)}
                onClick={() => run(c)}
              >
                <span>{c.id === "copy-email" && copied ? t.emailCopied : c.label}</span>
                {c.hint && <span className={styles.kbd}>{c.hint}</span>}
              </div>
            </li>
          ))}
        </ul>
        <p role="status" className={styles.status}>
          {copied ? t.emailCopied : ""}
        </p>
      </dialog>
    </>
  );
}
