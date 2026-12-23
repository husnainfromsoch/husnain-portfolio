"use client";

import { motion } from "framer-motion";
import { useReducedMotionAfterMount } from "@/components/useReducedMotionAfterMount";

/** Handwritten margin note. The looped arrow draws itself from the words
    towards the text on its left, then the tip appears. */
export default function HandNote({ text, className = "" }: { text: string; className?: string }) {
  const reduced = useReducedMotionAfterMount();
  const t = (duration: number, delay: number) =>
    reduced ? { duration: 0 } : { duration, delay, ease: "easeInOut" as const };
  const draw = (duration: number, delay: number) => ({
    hidden: { pathLength: 0, opacity: 0 },
    shown: {
      pathLength: 1,
      opacity: 1,
      transition: { pathLength: t(duration, delay), opacity: t(0.01, delay) },
    },
  });

  return (
    <motion.div
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -30% 0px" }}
      className={`flex items-end gap-2 text-accent-text ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 150 90"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-24 shrink-0 lg:w-32"
      >
        <motion.path
          variants={draw(0.9, 0.45)}
          d="M142 70C110 84 78 74 74 50C71 30 94 26 96 44C98 64 52 62 12 30"
        />
        <motion.path variants={draw(0.25, 1.3)} d="M31 30L12 30L16 49" />
      </svg>
      <motion.p
        variants={{
          hidden: { opacity: 0, x: 10, rotate: -5 },
          shown: { opacity: 1, x: 0, rotate: -5, transition: t(0.5, 0) },
        }}
        className="whitespace-nowrap font-hand text-[1.75rem] leading-none lg:text-[2rem]"
      >
        {text}
      </motion.p>
    </motion.div>
  );
}
