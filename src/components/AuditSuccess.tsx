"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { auditForm, socials } from "@/content/site";
import { ArrowBadge, buttonClass } from "@/components/ui";

const ease = [0.22, 1, 0.36, 1] as const;
const COLORS = ["bg-accent", "bg-ink", "bg-accent-text", "bg-line"];

/* Confetti: each piece flies out from the tick, then falls. Worked out once
   from its number, so there is nothing random while rendering. */
const CONFETTI = Array.from({ length: 36 }, (_, i) => {
  const angle = (i / 36) * Math.PI * 2;
  const distance = 110 + ((i * 47) % 130);
  return {
    x: Math.cos(angle) * distance * 1.35,
    y: Math.sin(angle) * distance * 0.7 - 30,
    fall: 170 + ((i * 31) % 120),
    spin: (i % 2 ? 1 : -1) * (200 + ((i * 53) % 340)),
    delay: 0.35 + (i % 5) * 0.03,
    color: COLORS[i % COLORS.length],
    shape: ["h-3.5 w-2 rounded-[2px]", "size-2.5 rounded-full", "h-1.5 w-4 rounded-full"][i % 3],
  };
});

/** Thank-you screen shown inside the audit pop-up after a request is sent.
    Wording is in site.ts (`auditForm.success`). With "reduce motion" turned on,
    everything simply appears, without confetti. */
export default function AuditSuccess({ name, onClose }: { name: string; onClose: () => void }) {
  const still = !!useReducedMotion();
  const heading = useRef<HTMLHeadingElement>(null);
  const { success } = auditForm;
  const whatsapp = socials.find((s) => s.icon === "whatsapp");

  // The form (and its focused button) is gone, so move keyboard focus here
  useEffect(() => heading.current?.focus({ preventScroll: true }), []);

  const rise = (delay: number) => ({
    initial: still ? false : ({ opacity: 0, y: 18 } as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease },
  });

  return (
    <div className="relative flex flex-col items-center pb-1 pt-6 text-center">
      {/* ---------- Tick, rings and confetti ---------- */}
      <div aria-hidden="true" className="relative flex size-20 items-center justify-center">
        {!still && (
          <>
            {[0, 1].map((i) => (
              <motion.span
                key={i}
                className="absolute inset-0 rounded-full border-2 border-accent"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 2.3, opacity: [0, 0.6, 0] }}
                transition={{ duration: 1.5, delay: 0.35 + i * 0.3, ease: "easeOut" }}
              />
            ))}
            {CONFETTI.map((c, i) => (
              <motion.span
                key={i}
                className={`pointer-events-none absolute ${c.shape} ${c.color}`}
                initial={{ x: 0, y: 0, scale: 0, opacity: 0, rotate: 0 }}
                animate={{
                  x: [0, c.x, c.x * 1.12],
                  y: [0, c.y, c.y + c.fall],
                  scale: [0, 1, 0.8],
                  opacity: [0, 1, 0],
                  rotate: [0, c.spin * 0.5, c.spin],
                }}
                transition={{ duration: 2.3, delay: c.delay, times: [0, 0.3, 1], ease: ["easeOut", "easeIn"] }}
              />
            ))}
          </>
        )}
        <motion.span
          className="absolute inset-0 rounded-full bg-accent"
          initial={still ? false : { scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 15 }}
        />
        <svg viewBox="0 0 24 24" fill="none" className="relative size-10 text-on-accent">
          <motion.path
            d="m5 12.5 4.5 4.5L19 7"
            stroke="currentColor"
            strokeWidth={2.4}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={still ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.3, ease: "easeOut" }}
          />
        </svg>
      </div>

      {/* ---------- Message ---------- */}
      <motion.div {...rise(0.45)} role="status">
        <h2
          id="audit-title"
          ref={heading}
          tabIndex={-1}
          className="mt-6 font-display text-[1.75rem] font-bold leading-[1.15] tracking-[-0.02em] outline-none [overflow-wrap:anywhere] sm:text-[2.1rem]"
        >
          {success.headingStart} <span className="text-accent">{name || success.nameFallback}!</span>
        </h2>
        <p className="mx-auto mt-2.5 max-w-md text-[15.5px] leading-relaxed text-muted">{success.text}</p>
      </motion.div>

      {/* ---------- What happens next ---------- */}
      <motion.p
        {...rise(0.65)}
        className="mt-7 text-xs font-semibold uppercase tracking-[0.18em] text-accent-text"
      >
        {success.nextLabel}
      </motion.p>
      <ol className="mt-4 grid w-full gap-3 text-left sm:grid-cols-3">
        {success.steps.map((step, i) => (
          <motion.li
            key={step.title}
            {...rise(0.8 + i * 0.16)}
            className="flex gap-3 rounded-2xl border border-line bg-paper p-4 sm:flex-col"
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-bold text-paper">
              {i + 1}
            </span>
            <span>
              <span className="block text-[15.5px] font-semibold leading-snug text-ink">{step.title}</span>
              <span className="mt-1 block text-sm leading-snug text-muted">{step.text}</span>
            </span>
          </motion.li>
        ))}
      </ol>

      {/* ---------- Where to go now ---------- */}
      <motion.div {...rise(1.35)} className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link href={success.work.href} onClick={onClose} className={buttonClass("accent", true)}>
          {success.work.label}
          <ArrowBadge />
        </Link>
        {whatsapp && (
          <a href={whatsapp.href} target="_blank" rel="noreferrer noopener" className={buttonClass("outline")}>
            {success.whatsapp}
          </a>
        )}
      </motion.div>
    </div>
  );
}
