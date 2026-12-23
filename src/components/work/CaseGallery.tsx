"use client";

import { useReducedMotionAfterMount } from "@/components/useReducedMotionAfterMount";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "@/content/projects/types";
import { ArrowLeft, ArrowRight, Plus } from "@/components/icons";
import Reveal from "@/components/Reveal";

type Shot = Project["images"][number];

const ease = [0.22, 1, 0.36, 1] as const;

/* Rows: one wide image, then pairs, and a lone last image goes full width.
   Images in a pair share a row height (each takes width in proportion to its
   shape), so every screenshot shows whole, never cropped. */
function toRows(images: Shot[]) {
  const rows: { shot: Shot; index: number }[][] = [];
  if (images.length === 0) return rows;
  rows.push([{ shot: images[0], index: 0 }]);
  for (let i = 1; i < images.length; i += 2) {
    rows.push(images.slice(i, i + 2).map((shot, j) => ({ shot, index: i + j })));
  }
  return rows;
}

export default function CaseGallery({ images }: { images: Shot[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const reduced = useReducedMotionAfterMount();

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (dir: number) => setOpen((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length],
  );

  // Keyboard controls and scroll lock while the full-screen view is open
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  const current = open === null ? null : images[open];

  return (
    <>
      <div className="flex flex-col gap-5 sm:gap-6">
        {toRows(images).map((row, r) => (
          <div key={r} className="flex flex-col gap-5 sm:flex-row sm:gap-6">
            {row.map(({ shot, index }) => (
              <div
                key={shot.src}
                className="min-w-0 sm:[flex:var(--r)_1_0%]"
                style={{ "--r": shot.width / shot.height } as React.CSSProperties}
              >
              <Reveal delay={(index % 2) * 0.08}>
                <figure>
                  <button
                    type="button"
                    onClick={() => setOpen(index)}
                    aria-label={`View larger: ${shot.alt}`}
                    className="group relative block w-full cursor-zoom-in overflow-hidden rounded-[14px] border border-line bg-card"
                  >
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      sizes={row.length > 1 ? "(min-width: 640px) 50vw, 100vw" : "100vw"}
                      quality={90}
                      className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="pointer-events-none absolute right-4 top-4 flex size-11 scale-75 items-center justify-center rounded-full bg-ink text-paper opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                      <Plus className="size-5" />
                    </span>
                  </button>
                  <figcaption className="mt-3 flex items-baseline gap-3 text-sm">
                    <span className="font-display font-bold text-accent-text">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {shot.caption && <span className="text-ink/70">{shot.caption}</span>}
                  </figcaption>
                </figure>
              </Reveal>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Full-screen view */}
      <AnimatePresence>
        {current && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={current.alt}
            data-lenis-prevent
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 p-4 sm:p-10"
            initial={reduced ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={close}
          >
            <motion.div
              key={current.src}
              className="relative"
              initial={reduced ? undefined : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                sizes="100vw"
                quality={90}
                className="block h-auto max-h-[82vh] w-auto max-w-full rounded-[10px]"
              />
              {current.caption && (
                <p className="mt-4 text-center text-sm text-paper/70">{current.caption}</p>
              )}
            </motion.div>

            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 flex size-12 items-center justify-center rounded-full bg-paper text-ink transition-transform duration-300 hover:rotate-90 sm:right-8 sm:top-8"
            >
              <Plus className="size-5 rotate-45" />
            </button>
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(-1);
                  }}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-paper/10 text-paper transition-colors hover:bg-paper hover:text-ink sm:left-8"
                >
                  <ArrowLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(1);
                  }}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-paper/10 text-paper transition-colors hover:bg-paper hover:text-ink sm:right-8"
                >
                  <ArrowRight className="size-5" />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
