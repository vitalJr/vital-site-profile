"use client";

import { useCopyToClipboard } from "@/hooks";
import { cx } from "@/lib/style";
import styles from "./CopyEmail.module.css";

type Props = { email: string; copyLabel: string; copiedLabel: string };

export default function CopyEmail({ email, copyLabel, copiedLabel }: Props) {
  const { copied, copy } = useCopyToClipboard();

  const onClick = async () => {
    const ok = await copy(email);
    if (!ok) window.location.href = `mailto:${email}`;
  };

  return (
    <button type="button" className={styles.copy} onClick={onClick}>
      <span className={cx("mono", styles.label)} role="status">
        {copied ? copiedLabel : copyLabel}
      </span>
      <span className={styles.email}>{email}</span>
    </button>
  );
}
