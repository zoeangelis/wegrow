"use server";

import { content } from "@/components/content";
import { validateContact, type ContactErrors, type ContactValues } from "@/lib/validate-contact";

export type ContactResult = { ok: true } | { ok: false; errors?: ContactErrors; server?: true };

/**
 * "Find your team" submissions.
 *
 * With RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL set (see .env.example),
 * each submission is emailed to you via Resend, with Reply-To set to the visitor.
 * Without them, submissions are only written to the server log.
 */
export async function submitContact(formData: FormData): Promise<ContactResult> {
  // Honeypot: real visitors never see or fill this field.
  if (String(formData.get("website") ?? "")) return { ok: true };

  const values: ContactValues = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    interest: String(formData.get("interest") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };

  const errors = validateContact(values);
  if (Object.keys(errors).length) return { ok: false, errors };

  const lang = formData.get("lang") === "de" ? "de" : "en";
  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;

  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    console.log("[contact] email not configured, logging submission instead", { ...values, lang });
    return { ok: true };
  }

  // Always describe the interest in English for your inbox.
  const interest = content.en.form.interests[values.interest as keyof typeof content.en.form.interests];
  const text = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Interested in: ${interest}`,
    `Site language: ${lang.toUpperCase()}`,
    "",
    "What they'd like to work on:",
    values.message,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: CONTACT_TO_EMAIL.split(",").map((s) => s.trim()),
        reply_to: values.email,
        subject: `Find your team: ${values.name.replace(/[\r\n]+/g, " ")}`,
        text,
      }),
    });
    if (!res.ok) {
      console.error("[contact] Resend error", res.status, await res.text());
      return { ok: false, server: true };
    }
    return { ok: true };
  } catch (err) {
    console.error("[contact] Resend request failed", err);
    return { ok: false, server: true };
  }
}
