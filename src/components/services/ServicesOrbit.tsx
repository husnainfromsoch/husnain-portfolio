"use client";

import { useReducedMotionAfterMount } from "@/components/useReducedMotionAfterMount";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { services, servicesSection } from "@/content/site";
import { serviceIcons } from "@/components/icons";

/* Services hero visual: "your business" in the centre, the five services
   around it. Every couple of seconds one service lights up, a dot travels
   out along its line and its name shows in the centre.
   Decorative only (aria-hidden). Text comes from src/content/site.ts. */

const SIZE = 400; // SVG coordinate space
const C = SIZE / 2;
const R = 150; // ring radius
const STEP_MS = 2200;

const nodes = services.map((s, i) => {
  const angle = (-90 + (360 / services.length) * i) * (Math.PI / 180);
  return {
    slug: s.slug,
    title: s.title,
    Icon: serviceIcons[s.icon as keyof typeof serviceIcons],
    x: C + R * Math.cos(angle),
    y: C + R * Math.sin(angle),
  };
});

export default function ServicesOrbit() {
  const reduce = useReducedMotionAfterMount();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setActive((a) => (a + 1) % nodes.length), STEP_MS);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[420px] select-none">
      {/* Lines, ring and travelling dot */}
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 h-full w-full">
        <motion.circle
          cx={C}
          cy={C}
          r={R}
          fill="none"
          stroke="var(--line)"
          strokeWidth={1.5}
          strokeDasharray="4 8"
          style={{ originX: "50%", originY: "50%" }}
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 60, ease: "linear", repeat: Infinity }}
        />
        <circle cx={C} cy={C} r={R + 34} fill="none" stroke="var(--line)" strokeWidth={1} opacity={0.6} />

        {nodes.map((n, i) => {
          const on = i === active && !reduce;
          return (
            <line
              key={n.slug}
              x1={C}
              y1={C}
              x2={n.x}
              y2={n.y}
              stroke={on ? "var(--accent)" : "var(--line)"}
              strokeWidth={on ? 2 : 1.5}
              style={{ transition: "stroke 0.4s ease" }}
            />
          );
        })}

        {!reduce && (
          <motion.circle
            key={active}
            r={5}
            fill="var(--accent)"
            initial={{ cx: C, cy: C, opacity: 0 }}
            animate={{ cx: nodes[active].x, cy: nodes[active].y, opacity: [0, 1, 1, 0] }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
          />
        )}
      </svg>

      {/* Centre hub */}
      <div className="absolute left-1/2 top-1/2 flex h-[38%] w-[38%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-ink px-4 text-center text-paper shadow-xl">
        <span className="text-xs uppercase tracking-[0.14em] text-paper/60">
          {servicesSection.orbitCenter}
        </span>
        <div className="relative mt-1.5 h-10 w-full">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={reduce ? "static" : active}
              className="absolute inset-0 flex items-center justify-center text-sm font-semibold leading-tight"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              {reduce ? servicesSection.orbitCenterStatic : nodes[active].title}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      {/* Service nodes */}
      {nodes.map((n, i) => {
        const on = i === active && !reduce;
        return (
          <div
            key={n.slug}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${(n.x / SIZE) * 100}%`, top: `${(n.y / SIZE) * 100}%` }}
          >
            {on && (
              <motion.span
                key={`ping-${active}`}
                className="absolute inset-0 rounded-full bg-accent"
                initial={{ scale: 1, opacity: 0.45 }}
                animate={{ scale: 1.9, opacity: 0 }}
                transition={{ duration: 1.1, ease: "easeOut", delay: 0.6 }}
              />
            )}
            <motion.div
              className={`relative grid h-14 w-14 place-items-center rounded-full border sm:h-16 sm:w-16 ${
                on ? "border-accent bg-accent text-on-accent" : "border-line bg-card text-ink"
              }`}
              animate={{ scale: on ? 1.12 : 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 18, delay: on ? 0.6 : 0 }}
              style={{ transition: "background-color 0.4s ease, border-color 0.4s ease, color 0.4s ease" }}
            >
              <n.Icon className="h-6 w-6 sm:h-7 sm:w-7" />
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
