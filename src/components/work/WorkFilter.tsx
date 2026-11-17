"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import type { Project } from "@/content/projects";
import { services, workPage } from "@/content/site";
import { serviceIcons } from "@/components/icons";
import { ArrowRight } from "@/components/icons";
import { primaryService, projectStats } from "@/content/projects/stats";

const ease = [0.22, 1, 0.36, 1] as const;

export default function WorkFilter({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<string>("all");
  const reduced = useReducedMotion();

  const filters = useMemo(
    () => [
      { slug: "all", title: workPage.filterAll, icon: null },
      ...services.map((s) => ({ slug: s.slug, title: s.title, icon: s.icon })),
    ],
    [],
  );

  const filtered =
    active === "all" ? projects : projects.filter((p) => p.services.includes(active as never));

  return (
    <div>
      {/* Filter bar */}
      <div
        role="tablist"
        aria-label={workPage.filterLabel}
        className="flex flex-wrap gap-2.5"
      >
        {filters.map((f) => {
          const isActive = active === f.slug;
          const Icon = f.icon ? serviceIcons[f.icon as keyof typeof serviceIcons] : null;
          return (
            <button
              key={f.slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(f.slug)}
              className={`group inline-flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
                isActive
                  ? "border-ink bg-ink text-paper shadow-[0_8px_20px_rgba(12,4,7,0.18)]"
                  : "border-line bg-card text-ink/70 hover:border-ink/40 hover:text-ink"
              }`}
            >
              {Icon && (
                <span
                  className={`flex size-6 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                    isActive
                      ? "bg-accent text-on-accent"
                      : "bg-ink/[0.07] text-ink/70 group-hover:bg-accent-soft group-hover:text-accent-text"
                  }`}
                >
                  <Icon className="size-3.5" />
                </span>
              )}
              {f.title}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <AnimatePresence mode="wait">
        <motion.ul
          key={active}
          initial={reduced ? undefined : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -12 }}
          transition={{ duration: 0.4, ease }}
          className="mt-12 grid gap-6 sm:mt-14 xl:grid-cols-2"
        >
          {filtered.length === 0 && (
            <li className="col-span-full py-20 text-center text-muted">{workPage.empty}</li>
          )}

          {filtered.map((project, i) => (
            <motion.li
              key={project.slug}
              initial={reduced ? undefined : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08, ease }}
              className="flex"
            >
              <Link
                href={`/work/${project.slug}`}
                className="group flex w-full flex-col overflow-hidden rounded-card border border-line bg-card transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1 hover:border-ink/20 hover:shadow-[0_24px_50px_rgba(14,14,14,0.10)] md:flex-row"
              >
                {/* Image: on top on phones, a tall left panel from tablet up */}
                <div className="relative aspect-[4/3] shrink-0 overflow-hidden bg-accent-soft md:aspect-auto md:min-h-[340px] md:w-[40%]">
                  <Image
                    src={project.cover.src}
                    alt={project.cover.alt}
                    fill
                    sizes="(min-width: 1280px) 300px, (min-width: 768px) 40vw, 100vw"
                    style={{ objectPosition: project.cover.position ?? "center" }}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>

                {/* Words */}
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <span className="self-start rounded-full bg-accent px-3.5 py-1.5 text-xs font-semibold text-on-accent">
                    {primaryService(project)}
                  </span>

                  <h3 className="mt-5 font-display text-xl font-bold leading-[1.2] tracking-[-0.025em] sm:text-[1.4rem]">
                    {project.headline ?? project.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    {project.title} · {project.country}
                  </p>

                  <dl className="mt-6 grid grid-cols-3 gap-2.5">
                    {projectStats(project).map((s) => (
                      <div key={s.label} className="rounded-btn border border-line p-3 sm:p-3.5">
                        <dt className="sr-only">{s.label}</dt>
                        <dd>
                          <span className="block font-display text-2xl font-bold leading-none tracking-[-0.03em] sm:text-[1.75rem]">
                            {s.value}
                          </span>
                          <span className="mt-2 block text-xs leading-snug text-muted sm:text-[13px]">
                            {s.label}
                          </span>
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <span className="mt-auto inline-flex items-center gap-1.5 pt-7 text-base font-semibold text-accent-text">
                    {workPage.cardCta}
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </div>
  );
}
