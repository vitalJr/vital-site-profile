/**
 * The contact form is shown only when an email provider is configured.
 * Set RESEND_API_KEY (and optionally CONTACT_FROM_EMAIL, a sender on a domain verified in Resend).
 */
export const isContactFormEnabled = (env: Record<string, string | undefined> = process.env) =>
  Boolean(env.RESEND_API_KEY);

/** Submissions faster than this are treated as bots. */
export const MIN_FILL_MS = 2_000;
