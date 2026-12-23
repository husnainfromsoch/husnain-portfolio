"use client";

import { motion } from "framer-motion";
import { nextSteps } from "@/content/site";
import { Check } from "@/components/icons";
import { useReducedMotionAfterMount } from "@/components/useReducedMotionAfterMount";

const ease = [0.22, 1, 0.36, 1] as const;
const { chat, plan, build } = nextSteps.visuals;

/** Small animated picture for one step: 0 = the call, 1 = the plan, 2 = the build.
    Plays once it is on screen. */
export default function StepVisual({ step }: { step: number }) {
  const reduced = useReducedMotionAfterMount();

  const at = (delay: number, duration = 0.5) =>
    reduced ? { duration: 0 } : { duration, delay, ease };
  const rise = (delay: number) => ({
    hidden: { opacity: 0, y: 16 },
    shown: { opacity: 1, y: 0, transition: at(delay) },
  });
  const pop = (delay: number) => ({
    hidden: { opacity: 0, scale: 0.6 },
    shown: { opacity: 1, scale: 1, transition: at(delay, 0.4) },
  });
  const grow = (delay: number) => ({
    hidden: { scaleX: 0 },
    shown: { scaleX: 1, transition: at(delay, 0.7) },
  });

  return (
    <motion.div
      aria-hidden="true"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.4 }}
      className="flex size-full flex-col justify-center p-5 text-ink sm:p-8"
    >
      {step === 0 && (
        <div className="flex flex-col gap-3">
          {chat.map((m, i) => (
            <motion.p
              key={m.text}
              variants={rise(0.15 + i * 0.55)}
              className={`max-w-[82%] rounded-[20px] px-4 py-2.5 text-[15px] leading-snug sm:px-5 sm:py-3 sm:text-base ${
                m.from === "me"
                  ? "self-end rounded-br-small bg-ink text-paper"
                  : "self-start rounded-bl-small bg-card"
              }`}
            >
              {m.text}
            </motion.p>
          ))}
        </div>
      )}

      {step === 1 && (
        <div className="rounded-[20px] bg-card p-5 sm:p-7">
          <p className="font-display text-xl font-semibold">{plan.title}</p>
          <div className="mt-4 flex flex-col gap-3.5">
            {plan.rows.map((row, i) => (
              <motion.div key={row.label} variants={rise(0.15 + i * 0.3)}>
                <p className="text-sm font-medium leading-snug">{row.label}</p>
                <div className="relative mt-1.5 h-2.5 rounded-full bg-accent-soft">
                  <motion.span
                    variants={grow(0.35 + i * 0.3)}
                    style={{ left: `${row.start}%`, width: `${row.length}%` }}
                    className={`absolute inset-y-0 origin-left rounded-full ${
                      i === plan.rows.length - 1 ? "bg-accent" : "bg-ink"
                    }`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
          <motion.p
            variants={pop(1.8)}
            className="mt-5 inline-flex origin-left items-center gap-2 text-sm font-semibold"
          >
            <span className="flex size-6 items-center justify-center rounded-full bg-accent text-on-accent">
              <Check className="size-3.5" />
            </span>
            {plan.done}
          </motion.p>
        </div>
      )}

      {step === 2 && (
        <div>
          <div className="overflow-hidden rounded-[20px] bg-card">
            <div className="flex h-11 items-center justify-between bg-ink px-4 text-paper">
              <span className="text-xs">{build.address}</span>
              <motion.span
                variants={pop(1.7)}
                className="rounded-full bg-accent px-3 py-0.5 text-xs font-semibold leading-5 text-on-accent"
              >
                {build.status}
              </motion.span>
            </div>
            {/* The page putting itself together, block by block */}
            <div className="grid grid-cols-[1.2fr_1fr] gap-4 p-4 sm:p-5">
              <div className="flex flex-col justify-center gap-2.5">
                <motion.span variants={grow(0.2)} className="h-4 w-full origin-left rounded-small bg-ink" />
                <motion.span variants={grow(0.35)} className="h-4 w-2/3 origin-left rounded-small bg-ink" />
                <motion.span variants={grow(0.5)} className="h-2 w-5/6 origin-left rounded-small bg-line" />
                <motion.span variants={pop(0.75)} className="mt-1 h-6 w-20 origin-left rounded-full bg-accent" />
              </div>
              <motion.span variants={rise(0.6)} className="h-28 rounded-[14px] bg-accent-soft sm:h-32" />
              <div className="col-span-2 grid grid-cols-3 gap-3">
                {[0, 1, 2].map((n) => (
                  <motion.span
                    key={n}
                    variants={rise(0.95 + n * 0.15)}
                    className="h-12 rounded-[10px] bg-accent-soft sm:h-14"
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            {build.checks.map((c, i) => (
              <motion.span
                key={c}
                variants={pop(1.9 + i * 0.25)}
                className="inline-flex origin-left items-center gap-2 text-sm font-semibold"
              >
                <span className="flex size-6 items-center justify-center rounded-full bg-accent text-on-accent">
                  <Check className="size-3.5" />
                </span>
                {c}
              </motion.span>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
