"use client";

import { useReducedMotionAfterMount } from "@/components/useReducedMotionAfterMount";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState, type ComponentType, type SVGProps } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ArrowRight, Pause, Play } from "@/components/icons";

/* Adapted from the 21st.dev "feature carousel":
   - colours come from the site tokens (no hard-coded blue)
   - gradients removed (site rule) — solid panels instead
   - content is passed in from src/content/site.ts
   - pause button + keyboard support + reduced-motion support added */

export type CarouselItem = {
  id: string;
  number: string;
  label: string;
  description: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  image: { src: string; alt: string };
};

type Props = {
  items: CarouselItem[];
  linkLabel: string;
  pauseLabel: string;
  playLabel: string;
  /** milliseconds between slides */
  interval?: number;
};

/* Height of one service row in the list, in pixels */
const ITEM_HEIGHT = 64;

export function FeatureCarousel({
  items,
  linkLabel,
  pauseLabel,
  playLabel,
  interval = 4000,
}: Props) {
  const reduced = useReducedMotionAfterMount();
  const [step, setStep] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  const len = items.length;
  const current = ((step % len) + len) % len;
  const paused = hovered || userPaused || !!reduced;

  const next = useCallback(() => setStep((s) => s + 1), []);

  /* Jump to any chip, moving the shortest way round */
  const goTo = (index: number) => {
    let diff = index - current;
    if (diff > len / 2) diff -= len;
    if (diff < -len / 2) diff += len;
    setStep((s) => s + diff);
  };

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, interval);
    return () => clearInterval(id);
  }, [next, paused, interval]);

  const status = (index: number) => {
    let diff = index - current;
    if (diff > len / 2) diff -= len;
    if (diff < -len / 2) diff += len;
    if (diff === 0) return "active";
    if (diff === -1) return "prev";
    if (diff === 1) return "next";
    return "hidden";
  };

  const spring = reduced ? { duration: 0 } : undefined;

  return (
    <div
      className="relative flex min-h-[600px] flex-col overflow-hidden rounded-card border border-line lg:h-[600px] lg:flex-row xl:aspect-[16/9] xl:h-auto"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
    >
      {/* ---------------------- Left: calm, fixed list of services ----------------------
          Every service stays readable in the same place; a dark pill slides to the
          active one. Orange is only used for the active icon. */}
      <div className="relative z-30 flex w-full flex-col justify-center bg-accent-soft px-4 py-8 sm:px-10 lg:h-full lg:w-[42%] lg:px-10 lg:py-0">
        <div
          role="tablist"
          aria-label="Services"
          aria-orientation="vertical"
          className="relative"
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowRight") {
              e.preventDefault();
              next();
            }
            if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
              e.preventDefault();
              setStep((s) => s - 1);
            }
          }}
        >
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={{ y: current * ITEM_HEIGHT }}
            transition={spring ?? { type: "spring", stiffness: 260, damping: 30 }}
            style={{ height: ITEM_HEIGHT }}
            className="absolute inset-x-0 top-0 rounded-full bg-ink"
          />
          {items.map((item, index) => {
            const active = index === current;
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`service-panel-${item.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => goTo(index)}
                style={{ height: ITEM_HEIGHT }}
                className={cn(
                  "group relative flex w-full items-center gap-4 rounded-full pl-3 pr-5 text-left transition-colors duration-300",
                  active ? "text-paper" : "text-ink/75 hover:text-ink",
                )}
              >
                <span
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-full transition-colors duration-300",
                    active ? "bg-accent text-on-accent" : "bg-card text-ink group-hover:bg-paper",
                  )}
                >
                  <Icon className="size-[18px]" />
                </span>
                <span className="text-base font-semibold leading-tight sm:text-lg">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Pause / play — required for auto-moving content (WCAG 2.2.2) */}
        {!reduced && (
          <button
            type="button"
            onClick={() => setUserPaused((p) => !p)}
            aria-label={userPaused ? playLabel : pauseLabel}
            className="ml-3 mt-6 flex size-11 items-center justify-center rounded-full border border-ink/20 text-ink/70 transition-colors hover:border-ink hover:text-ink lg:absolute lg:bottom-8 lg:left-10 lg:mt-0"
          >
            {userPaused ? <Play className="size-4" /> : <Pause className="size-4" />}
          </button>
        )}
      </div>

      {/* --------------------------- Right: card stack --------------------------- */}
      <div className="relative flex min-h-[560px] flex-1 items-center justify-center overflow-hidden bg-black px-5 py-14 sm:min-h-[620px] sm:px-12 lg:h-full lg:min-h-0 lg:py-12">
        <div className="relative aspect-[3/4] w-full max-w-[420px] sm:aspect-[4/5]">
          {items.map((item, index) => {
            const s = status(index);
            const active = s === "active";
            const side = s === "prev" || s === "next";

            return (
              <motion.div
                key={item.id}
                id={`service-panel-${item.id}`}
                role="tabpanel"
                aria-hidden={!active}
                initial={false}
                animate={{
                  x: active ? 0 : s === "prev" ? -110 : s === "next" ? 110 : 0,
                  scale: active ? 1 : side ? 0.85 : 0.7,
                  opacity: active ? 1 : side ? 0.35 : 0,
                  rotate: s === "prev" ? -4 : s === "next" ? 4 : 0,
                  zIndex: active ? 20 : side ? 10 : 0,
                }}
                transition={spring ?? { type: "spring", stiffness: 260, damping: 25, mass: 0.8 }}
                className={cn(
                  "absolute inset-0 flex origin-center flex-col overflow-hidden rounded-card border-4 border-paper bg-card sm:border-8",
                  !active && "pointer-events-none",
                )}
              >
                <div className="relative aspect-[4/3] shrink-0 overflow-hidden">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="420px"
                    className={cn(
                      "object-cover transition-[filter] duration-700",
                      !active && "grayscale",
                    )}
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-card px-3 py-1 text-xs font-semibold tabular-nums">
                    {item.number} / {String(len).padStart(2, "0")}
                  </span>
                </div>

                <AnimatePresence>
                  {active && (
                    <motion.div
                      initial={reduced ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4, delay: 0.1 }}
                      className="flex flex-1 flex-col p-5 sm:p-6"
                    >
                      <p className="font-display text-xl font-bold tracking-[-0.02em] sm:text-2xl">
                        {item.label}
                      </p>
                      <p className="mt-2 line-clamp-3 text-sm text-muted sm:text-base">
                        {item.description}
                      </p>
                      <Link
                        href={item.href}
                        tabIndex={active ? 0 : -1}
                        className="group mt-auto inline-flex w-fit items-center gap-1.5 pt-3 text-sm font-semibold text-accent-text"
                      >
                        {linkLabel}
                        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default FeatureCarousel;
