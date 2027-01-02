"use client";

import { useRef, useState, useTransition, type FocusEvent, type FormEvent, type ReactNode } from "react";
import { submitContact } from "@/app/actions/contact";
import Link from "next/link";
import { content, interestOptions, localePath, type Lang } from "../content";
import { contactFields, validateContact, validateField, type ContactErrors, type ContactField } from "@/lib/validate-contact";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

const control =
  "w-full rounded-[14px] border border-line bg-white px-4 py-3.5 text-[15px] leading-[normal] font-semibold text-ink placeholder:text-subtle aria-[invalid=true]:border-error";

export function TeamForm({ lang }: { lang: Lang }) {
  const t = content[lang].form;
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [serverError, setServerError] = useState(false);
  const [sent, setSent] = useState(false);
  const [pending, startTransition] = useTransition();

  const read = (form: HTMLFormElement) => {
    const data = new FormData(form);
    return {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      interest: String(data.get("interest") ?? ""),
      message: String(data.get("message") ?? ""),
    };
  };

  const onBlur = (e: FocusEvent<HTMLFormElement>) => {
    const el = e.target as unknown as HTMLInputElement;
    const field = el.name as ContactField;
    if (!contactFields.includes(field)) return;
    // Don't nag about a field the visitor merely tabbed through.
    if (!el.value && !errors[field]) return;
    setErrors((prev) => ({ ...prev, [field]: validateField(field, el.value) }));
  };

  const focusFirstInvalid = (errs: ContactErrors) => {
    const first = contactFields.find((f) => errs[f]);
    if (first) (formRef.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const errs = validateContact(read(form));
    setErrors(errs);
    setServerError(false);
    if (Object.keys(errs).length) {
      focusFirstInvalid(errs);
      return;
    }
    const data = new FormData(form);
    startTransition(async () => {
      try {
        const res = await submitContact(data);
        if (res.ok) {
          setSent(true);
          form.reset();
        } else if (res.errors) {
          setErrors(res.errors);
          focusFirstInvalid(res.errors);
        } else {
          setServerError(true);
        }
      } catch {
        setServerError(true);
      }
    });
  };

  const fieldProps = (field: ContactField) => ({
    id: `team-${field}`,
    name: field,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `team-${field}-error` : undefined,
    onInput: () => errors[field] && setErrors((prev) => ({ ...prev, [field]: undefined })),
  });

  // Plain render helpers (not components) so inputs keep their identity and focus across re-renders.
  const renderError = (field: ContactField) =>
    errors[field] ? (
      <p id={`team-${field}-error`} className="m-0 text-sm font-medium text-error">
        {t.errors[errors[field]!]}
      </p>
    ) : null;

  const renderField = (field: ContactField, label: string, children: ReactNode) => (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={`team-${field}`} className="text-[15px] font-semibold">
        {label}
      </label>
      {children}
      {renderError(field)}
    </div>
  );

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      onBlur={onBlur}
      className="flex min-w-0 flex-[1_1_444px] flex-col gap-4 rounded-[28px] bg-white p-6 sm:p-8"
    >
      {sent ? (
        <p role="status" className="m-0 text-lg font-semibold leading-relaxed">
          {t.success}
        </p>
      ) : (
        <>
          {renderField("name", t.name, (
            <input type="text" autoComplete="name" maxLength={100} className={control} {...fieldProps("name")} />
          ))}
          {renderField("email", t.email, (
            <input type="email" autoComplete="email" inputMode="email" maxLength={254} className={control} {...fieldProps("email")} />
          ))}
          {renderField("interest", t.interest, (
            <div className="relative">
              <select className={cn(control, "cursor-pointer appearance-none pr-11")} defaultValue={interestOptions[0]} {...fieldProps("interest")}>
                {interestOptions.map((o) => (
                  <option key={o} value={o}>
                    {t.interests[o]}
                  </option>
                ))}
              </select>
              <ChevronDown size={18} aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink" />
            </div>
          ))}
          {renderField("message", t.message, (
            <textarea rows={4} maxLength={2000} placeholder={t.placeholder} className={cn(control, "resize-y")} {...fieldProps("message")} />
          ))}

          {/* Honeypot for bots; hidden from people and assistive tech. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label>
              Website
              <input type="text" name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <input type="hidden" name="lang" value={lang} />

          {/* GDPR: a short notice right at the form, linking to the full privacy policy. */}
          <p className="m-0 text-sm leading-relaxed text-muted">
            {t.privacy.before}
            {/* New tab, so whatever is typed into the form is kept. */}
            <Link href={localePath(lang, "/privacy")} target="_blank" rel="noopener" className="font-semibold text-ink underline underline-offset-2 hover:text-brand">
              {t.privacy.link}
            </Link>
            {t.privacy.after}
          </p>

          {serverError && (
            <p role="alert" className="m-0 text-sm font-medium text-error">
              {t.errors.server}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="self-start rounded-full border-none bg-brand px-7 py-[15px] text-base font-bold text-white hover:bg-brand-dark disabled:opacity-70"
          >
            {pending ? t.sending : t.send}
          </button>
        </>
      )}
    </form>
  );
}
