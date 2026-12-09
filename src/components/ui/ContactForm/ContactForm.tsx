"use client";

import { useActionState, useEffect, useId, useRef } from "react";
import { sendContactMessage, type ContactField, type ContactState } from "@/actions/contact";
import type { Dictionary } from "@/i18n/dictionaries";
import { cx } from "@/lib/style";
import styles from "./ContactForm.module.css";

type Props = {
  t: Dictionary["contact"]["form"];
  /** Injected in tests; defaults to the real Server Action. */
  action?: typeof sendContactMessage;
};

const initialState: ContactState = { status: "idle" };

export default function ContactForm({ t, action = sendContactMessage }: Props) {
  const [state, formAction, pending] = useActionState(action, initialState);
  const startedAt = useRef<HTMLInputElement>(null);
  const id = useId();

  // Record when the user first saw the form (client-only, so it can't cause a hydration mismatch).
  useEffect(() => {
    if (startedAt.current) startedAt.current.value = String(Date.now());
  }, []);

  const errors = state.status === "error" ? (state.fieldErrors ?? {}) : {};
  const values = state.status === "error" ? (state.values ?? {}) : {};
  const field = (name: ContactField) => ({
    id: `${id}-${name}`,
    name,
    defaultValue: values[name],
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
  });
  const errorText = (name: ContactField) =>
    errors[name] && (
      <span id={`${id}-${name}-error`} className={styles.error}>
        {t.errors[name]}
      </span>
    );

  if (state.status === "success") {
    return (
      <p className={cx(styles.form, styles.success)} role="status">
        {t.success}
      </p>
    );
  }

  return (
    <form action={formAction} className={styles.form} noValidate aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`} className={styles.title}>
        {t.title}
      </h3>

      <div className={styles.field}>
        <label htmlFor={`${id}-name`}>{t.name}</label>
        <input {...field("name")} type="text" autoComplete="name" required minLength={2} maxLength={100} />
        {errorText("name")}
      </div>
      <div className={styles.field}>
        <label htmlFor={`${id}-email`}>{t.email}</label>
        <input {...field("email")} type="email" autoComplete="email" required maxLength={200} />
        {errorText("email")}
      </div>
      <div className={cx(styles.field, styles.full)}>
        <label htmlFor={`${id}-message`}>{t.message}</label>
        <textarea {...field("message")} required minLength={10} maxLength={5000} />
        {errorText("message")}
      </div>

      {/* Spam protection: hidden from people, tempting for bots. */}
      <div className={styles.honeypot} aria-hidden>
        <label>
          Company <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input ref={startedAt} type="hidden" name="startedAt" defaultValue="" />

      <div className={styles.footer}>
        <p className={styles.status} role="status">
          {pending ? t.sending : state.status === "error" && !state.fieldErrors ? t.errors.generic : ""}
        </p>
        <button type="submit" className="btn btn--accent" disabled={pending}>
          {pending ? t.sending : t.send}
        </button>
      </div>
    </form>
  );
}
