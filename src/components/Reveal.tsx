"use client";

import { useReducedMotionAfterMount } from "@/components/useReducedMotionAfterMount";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** seconds of delay, for staggering items in a row */
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article";
};

/** Fades + lifts a section into view as you scroll to it. */
export default function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: Props) {
  const reduced = useReducedMotionAfterMount();
  const MotionTag = motion[as];

  /* Always the same element and starting styles, so the server HTML and the
     browser agree; with reduced motion the reveal simply takes 0s. */
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={reduced ? { duration: 0 } : { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}
