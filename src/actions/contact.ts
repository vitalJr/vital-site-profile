"use server";

import { z } from "zod";
import { profile } from "@/data/profile";
import { MIN_FILL_MS } from "@/config/contact";

export type ContactField = "name" | "email" | "message";
export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      fieldErrors?: Partial<Record<ContactField, true>>;
      values?: Partial<Record<ContactField, string>>;
    };

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(200),
  message: z.string().trim().min(10).max(5000),
});

const str = (v: FormDataEntryValue | null) => (typeof v === "string" ? v : "");

/**
 * Server Action behind the contact form (used with `useActionState`).
 * Validates with Zod, drops obvious bots (honeypot + minimum fill time) and sends via the Resend REST API.
 */
export async function sendContactMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Bots: a filled honeypot or an instant submit gets a fake success, so they don't retry.
  const startedAt = Number(str(formData.get("startedAt")));
  if (str(formData.get("company")) || (startedAt && Date.now() - startedAt < MIN_FILL_MS)) {
    return { status: "success" };
  }

  const values = {
    name: str(formData.get("name")),
    email: str(formData.get("email")),
    message: str(formData.get("message")),
  };
  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<ContactField, true>> = {};
    for (const issue of parsed.error.issues) fieldErrors[issue.path[0] as ContactField] = true;
    return { status: "error", fieldErrors, values };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { status: "error", values };

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
        to: [profile.email],
        reply_to: parsed.data.email,
        subject: `Portfolio message from ${parsed.data.name}`,
        text: `${parsed.data.message}\n\n— ${parsed.data.name} <${parsed.data.email}>`,
      }),
    });
    return res.ok ? { status: "success" } : { status: "error", values };
  } catch {
    return { status: "error", values };
  }
}
