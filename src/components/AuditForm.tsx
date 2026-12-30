"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { auditForm, services, site, socials } from "@/content/site";
import { ArrowRight, Check, Mail, Plus } from "@/components/icons";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-xl border border-line bg-card px-4 py-2.5 text-base leading-6 text-ink placeholder:text-muted/70 transition-colors hover:border-ink/40 focus:border-ink";

function Field({
  id,
  label,
  required,
  className,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold leading-5 text-ink">
        {label}
        {required && (
          <span className="text-accent-text" aria-hidden="true">
            {" "}*
          </span>
        )}
      </label>
      {children}
    </div>
  );
}

/** The "Book a free audit" pop-up. It lives once in the layout and opens when
    any link marked `data-audit` is clicked. Without JavaScript those links
    simply go to the Contact page. All wording is in site.ts (`auditForm`). */
export default function AuditForm() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const { fields } = auditForm;
  const whatsapp = socials.find((s) => s.icon === "whatsapp");

  useEffect(() => {
    // Capture phase on window: runs before next/link, which then skips navigation
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (!(e.target instanceof Element) || !e.target.closest("a[data-audit]")) return;
      e.preventDefault();
      if (dialog.current?.open) return;
      setStatus((s) => (s === "sending" ? s : "idle"));
      dialog.current?.showModal();
      document.documentElement.style.overflow = "hidden";
    };
    window.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("click", onClick, true);
      document.documentElement.style.overflow = "";
    };
  }, []);

  const close = () => dialog.current?.close();

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const data = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(data), consent: data.get("consent") === "on" }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="audit-title"
      data-lenis-prevent
      onClose={() => {
        document.documentElement.style.overflow = "";
      }}
      // A press on the dark area outside the card closes the pop-up
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      className="m-auto max-h-none w-[calc(100%-24px)] max-w-[680px] overflow-hidden rounded-[24px] bg-card text-ink shadow-card backdrop:bg-black/70"
    >
      {/* Scrolls inside the card, so the rounded corners stay clean on short screens */}
      <div className="relative max-h-[calc(100dvh-24px)] overflow-y-auto overscroll-contain p-5 [scrollbar-width:thin] sm:p-8">
        <button
          type="button"
          onClick={close}
          aria-label={auditForm.close}
          className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-full bg-accent-soft text-ink transition-colors hover:bg-ink hover:text-paper sm:right-5 sm:top-5"
        >
          <Plus className="size-5 rotate-45" />
        </button>

        {status === "sent" ? (
          <div role="status" className="flex flex-col items-center py-10 text-center">
            <span className="flex size-16 items-center justify-center rounded-full bg-accent text-on-accent">
              <Check className="size-8" />
            </span>
            <h2 id="audit-title" className="mt-6 font-display text-3xl font-bold tracking-[-0.02em]">
              {auditForm.success.heading}
            </h2>
            <p className="mt-3 max-w-sm text-base leading-relaxed text-muted">{auditForm.success.text}</p>
            <button
              type="button"
              onClick={close}
              className="mt-7 rounded-cta bg-ink px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-accent hover:text-on-accent"
            >
              {auditForm.success.button}
            </button>
          </div>
        ) : (
          <>
            <h2
              id="audit-title"
              className="pr-14 font-display text-[1.75rem] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[2rem]"
            >
              {auditForm.headingStart} <span className="text-accent">{auditForm.headingAccent}</span>
            </h2>
            <p className="mt-2 text-[15px] leading-normal text-muted sm:pr-10">{auditForm.intro}</p>

            <form onSubmit={submit} className="mt-5 grid gap-3.5 sm:grid-cols-2 sm:gap-x-4">
              <Field id="audit-name" label={fields.name.label} required>
                <input
                  id="audit-name"
                  name="name"
                  required
                  maxLength={80}
                  autoComplete="name"
                  placeholder={fields.name.placeholder}
                  className={field}
                />
              </Field>

              <Field id="audit-email" label={fields.email.label} required>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
                  <input
                    id="audit-email"
                    name="email"
                    type="email"
                    required
                    maxLength={200}
                    autoComplete="email"
                    placeholder={fields.email.placeholder}
                    className={`${field} pl-12`}
                  />
                </div>
              </Field>

              <Field id="audit-service" label={fields.service.label} required>
                <select id="audit-service" name="service" required defaultValue="" className={field}>
                  <option value="" disabled>
                    {fields.service.placeholder}
                  </option>
                  {services.map((s) => (
                    <option key={s.slug}>{s.title}</option>
                  ))}
                  <option>{fields.service.notSure}</option>
                </select>
              </Field>

              <Field id="audit-website" label={fields.website.label}>
                <input
                  id="audit-website"
                  name="website"
                  maxLength={300}
                  autoComplete="url"
                  placeholder={fields.website.placeholder}
                  className={field}
                />
              </Field>

              <Field id="audit-message" label={fields.message.label} required className="sm:col-span-2">
                <textarea
                  id="audit-message"
                  name="message"
                  required
                  rows={3}
                  maxLength={3000}
                  placeholder={fields.message.placeholder}
                  className={`${field} block resize-y`}
                />
              </Field>

              {/* Hidden from people; bots fill it in and are ignored */}
              <input
                name="company_fax"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-paper px-4 py-3 text-sm leading-normal text-muted sm:col-span-2">
                <input
                  type="checkbox"
                  name="consent"
                  required
                  className="size-5 shrink-0 cursor-pointer accent-accent"
                />
                <span>{auditForm.consent}</span>
              </label>

              {status === "error" && (
                <p role="alert" className="rounded-xl border border-accent px-4 py-3 text-sm leading-normal text-ink sm:col-span-2">
                  {auditForm.error}{" "}
                  <a href={`mailto:${site.email}`} className="font-semibold underline">
                    {site.email}
                  </a>
                  {whatsapp && (
                    <>
                      {" · "}
                      <a href={whatsapp.href} target="_blank" rel="noreferrer noopener" className="font-semibold underline">
                        {whatsapp.label}
                      </a>
                    </>
                  )}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="group flex w-full items-center justify-center gap-2 rounded-cta bg-accent px-7 py-3 sm:col-span-2 text-base font-semibold text-on-accent transition-colors duration-300 hover:bg-ink hover:text-paper disabled:cursor-wait disabled:opacity-70"
              >
                {status === "sending" ? auditForm.sending : auditForm.submit}
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
