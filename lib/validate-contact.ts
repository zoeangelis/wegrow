import { interestOptions, type Interest } from "@/components/content";

/** Shared by the client form and the server action. */
export type ContactValues = { name: string; email: string; interest: string; message: string };
export type ContactField = keyof ContactValues;
export type ErrorKey =
  | "nameRequired"
  | "nameLength"
  | "emailRequired"
  | "emailInvalid"
  | "interestRequired"
  | "messageRequired"
  | "messageLength";
export type ContactErrors = Partial<Record<ContactField, ErrorKey>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateField(field: ContactField, raw: string): ErrorKey | undefined {
  const value = raw.trim();
  switch (field) {
    case "name":
      if (!value) return "nameRequired";
      if (value.length < 2 || value.length > 100) return "nameLength";
      return;
    case "email":
      if (!value) return "emailRequired";
      if (value.length > 254 || !EMAIL.test(value)) return "emailInvalid";
      return;
    case "interest":
      if (!interestOptions.includes(value as Interest)) return "interestRequired";
      return;
    case "message":
      if (!value) return "messageRequired";
      if (value.length < 10 || value.length > 2000) return "messageLength";
      return;
  }
}

export const contactFields: ContactField[] = ["name", "email", "interest", "message"];

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  for (const f of contactFields) {
    const e = validateField(f, values[f]);
    if (e) errors[f] = e;
  }
  return errors;
}
