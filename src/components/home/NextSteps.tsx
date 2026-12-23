"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { nextSteps } from "@/content/site";
import { Container, Heading } from "@/components/ui";
import StepVisual from "@/components/home/StepVisual";
import { useReducedMotionAfterMount } from "@/components/useReducedMotionAfterMount";

type StepProps = {
  index: number;
  last: boolean;
  reached: boolean;
  onReach: (index: number, reached: boolean) => void;
};

function Step({ index, last, reached, onReach }: StepProps) {
  const step = nextSteps.steps[index];
  const ref = useRef<HTMLLIElement>(null);
  /* 0 when the step's number reaches 60% down the screen, 1 when the step has passed it */
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end 0.6"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => onReach(index, v > 0));

  return (
    <li
      ref={ref}
      className={`relative grid grid-cols-[3rem_1fr] gap-x-5 sm:gap-x-8 ${
        last ? "lg:min-h-[220px]" : "pb-14 lg:min-h-[300px]"
      }`}
    >
      {/* Line to the next step: fills with orange as you scroll */}
      {!last && (
        <span aria-hidden="true" className="absolute bottom-0 left-[23px] top-12 w-0.5 bg-line">
          <motion.span
            style={{ scaleY: scrollYProgress }}
            className="absolute inset-0 origin-top bg-accent"
          />
        </span>
      )}

      <span
        aria-hidden="true"
        className={`relative flex size-12 items-center justify-center rounded-full border-2 font-display text-xl font-semibold transition-[background-color,border-color,color,transform] duration-500 ${
          reached
            ? "scale-110 border-accent bg-accent text-on-accent"
            : "border-line bg-paper text-muted"
        }`}
      >
        {index + 1}
      </span>

      <div className="min-w-0 pt-2">
        <h3
          className={`text-xl font-semibold leading-snug tracking-[-0.01em] transition-colors duration-500 sm:text-2xl ${
            reached ? "text-ink" : "text-muted"
          }`}
        >
          {step.title}
        </h3>
        <p className="mt-3 max-w-lg text-base leading-relaxed text-muted">{step.description}</p>

        {/* Phones and tablets: each picture sits under its own step */}
        <div className="mt-6 max-w-lg overflow-hidden rounded-[24px] bg-accent-soft lg:hidden">
          <StepVisual step={index} />
        </div>
      </div>
    </li>
  );
}

/** Three plain steps, so booking a call feels low-risk. On desktop the picture
    on the left stays in view and changes with the step you have scrolled to. */
export default function NextSteps() {
  const reduced = useReducedMotionAfterMount();
  const [active, setActive] = useState(0);

  const onReach = (index: number, reached: boolean) =>
    setActive((a) => (reached ? Math.max(a, index) : Math.min(a, Math.max(index - 1, 0))));

  return (
    <section className="border-b border-line py-24 sm:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Heading className="max-w-md">{nextSteps.heading}</Heading>

            <div className="relative mt-10 hidden h-[420px] overflow-hidden rounded-card bg-accent-soft lg:block">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  className="absolute inset-0"
                  exit={{ opacity: 0, y: reduced ? 0 : -20 }}
                  transition={{ duration: reduced ? 0 : 0.25 }}
                >
                  <StepVisual step={active} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <ol className="lg:pt-2">
            {nextSteps.steps.map((step, i) => (
              <Step
                key={step.title}
                index={i}
                last={i === nextSteps.steps.length - 1}
                reached={i <= active}
                onReach={onReach}
              />
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
