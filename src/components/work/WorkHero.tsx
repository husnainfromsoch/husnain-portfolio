"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/content/projects";
import { site, workPage } from "@/content/site";
import { ArrowUpRight } from "@/components/icons";
import { Container } from "@/components/ui";

const ease = [0.22, 1, 0.36, 1] as const;

type Stat = { value: number; label: string };

/** Dark stage at the top of /work: giant title, live counts and a
    moving strip of real project covers. */
export default function WorkHero({
  projects,
  stats,
  yearLabel,
}: {
  projects: Project[];
  stats: Stat[];
  yearLabel: string;
}) {
  const reduced = useReducedMotion();
  const words = workPage.heading.split(" ");

  /* Same starting styles on the server and in the browser (so the page
     hydrates cleanly); with reduced motion the move simply takes 0s. */
  const rise = (delay: number) => ({
    initial: { y: "105%" },
    animate: { y: "0%" },
    transition: reduced ? { duration: 0 } : { duration: 1, delay, ease },
  });

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: reduced ? { duration: 0 } : { duration: 0.8, delay, ease },
  });

  return (
    <section className="px-2.5 pt-2.5 sm:px-4 sm:pt-4">
      <div className="relative overflow-hidden rounded-[28px] bg-black text-paper sm:rounded-card">
        {/* Fine grid lines in the background, like a design canvas */}
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full text-paper opacity-[0.07]">
          <defs>
            <pattern id="work-grid" width="72" height="72" patternUnits="userSpaceOnUse">
              <path d="M72 0H0V72" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#work-grid)" />
        </svg>

        <Container className="relative pb-10 pt-8 sm:pb-14 sm:pt-12">
          {/* Top meta row */}
          <motion.div
            {...fade(0.05)}
            className="flex flex-wrap items-center justify-between gap-4 border-b border-paper/15 pb-5 text-xs font-semibold uppercase tracking-[0.2em] text-paper/60"
          >
            <span className="flex items-center gap-3">
              <span className="size-2 rounded-full bg-accent" />
              {workPage.heroKicker} — {yearLabel}
            </span>
            <span className="flex items-center gap-2.5">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#3BD46A] opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-[#3BD46A]" />
              </span>
              {site.availability}
            </span>
          </motion.div>

          <div className="mt-10 grid gap-10 sm:mt-14 sm:gap-14 xl:grid-cols-[1fr_auto] xl:items-end xl:gap-12">
          {/* Giant title */}
          <h1 className="font-display text-[clamp(2.75rem,10vw,6.5rem)] font-semibold leading-[1] tracking-[-0.02em] xl:text-[clamp(5.5rem,7vw,7rem)]">
            {words.map((word, i) => (
              <span key={word + i} className="block overflow-hidden pb-[0.06em]">
                <motion.span {...rise(0.1 + i * 0.12)} className="inline-flex items-start">
                  {word}
                  {i === words.length - 1 && (
                    <span className="ml-[0.1em] mt-[0.14em] font-display text-[0.2em] font-bold leading-none tracking-[-0.02em] text-accent">
                      ({String(projects.length).padStart(2, "0")})
                    </span>
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Sub + stats */}
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16 xl:grid-cols-1 xl:gap-8 xl:pb-3">
            <motion.p
              {...fade(0.45)}
              className="max-w-md text-base leading-relaxed text-paper/70 sm:text-lg"
            >
              {workPage.sub}
            </motion.p>

            <motion.dl {...fade(0.55)} className="grid grid-cols-3 gap-3 sm:gap-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="min-w-0 rounded-[20px] border border-paper/15 px-4 py-4 sm:min-w-[150px] sm:px-6 sm:py-5"
                >
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block font-display text-4xl font-bold leading-none tracking-[-0.02em] sm:text-6xl">
                      {String(s.value).padStart(2, "0")}
                    </span>
                    <span className="mt-3 block text-xs font-medium uppercase tracking-[0.14em] text-paper/55">
                      {s.label}
                    </span>
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>
          </div>
        </Container>

        {/* Moving strip of real covers — pauses on hover */}
        <motion.div {...fade(0.7)} className="relative pb-8 sm:pb-12">
          <div className="group/strip flex overflow-hidden">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1 || undefined}
                className="animate-marquee flex shrink-0 gap-3 pr-3 group-hover/strip:[animation-play-state:paused] sm:gap-4 sm:pr-4"
                style={{ ["--marquee-duration" as string]: "60s" }}
              >
                {projects.map((p) => (
                  <li key={p.slug} className="shrink-0">
                    <Link
                      href={`/work/${p.slug}`}
                      tabIndex={copy === 1 ? -1 : undefined}
                      className="group relative block h-[150px] w-[200px] overflow-hidden rounded-[18px] bg-paper/10 sm:h-[210px] sm:w-[280px] sm:rounded-[22px]"
                    >
                      <Image
                        src={p.cover.src}
                        alt={copy === 1 ? "" : p.cover.alt}
                        fill
                        sizes="280px"
                        style={{ objectPosition: p.cover.position ?? "center" }}
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                      <span className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between rounded-full bg-black px-3.5 py-2 text-xs font-semibold text-paper opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                        {p.title}
                        <ArrowUpRight className="size-3.5 text-accent" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
