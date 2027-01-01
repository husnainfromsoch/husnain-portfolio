"use client";

import { useReducedMotionAfterMount } from "@/components/useReducedMotionAfterMount";

import { useState, type PointerEvent } from "react";
import BrandThumb from "@/components/work/BrandThumb";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import type { Project } from "@/content/projects";
import { services, workPage } from "@/content/site";
import { ArrowUpRight } from "@/components/icons";

const ease = [0.22, 1, 0.36, 1] as const;
const isFinePointer = (e: PointerEvent) => e.pointerType === "mouse" || e.pointerType === "pen";

/* Short service names for the chips */
const shortService = Object.fromEntries(
  services.map((s) => [s.slug, s.title.replace(/ Development$/, "")]),
) as Record<string, string>;

/* Two equal columns, every card the same size and ratio */
export default function WorkExplorer({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:gap-y-20">
      {projects.map((project, i) => {
        /* A lone last card keeps the same size, centred in its row */
        const lone = i === projects.length - 1 && i % 2 === 0;
        return (
          <li
            key={project.slug}
            className={lone ? "md:col-span-2 md:mx-auto md:w-[calc(50%-0.75rem)]" : undefined}
          >
            <ProjectCard project={project} index={i} wide={false} />
          </li>
        );
      })}
    </ul>
  );
}

function ProjectCard({ project, index, wide }: { project: Project; index: number; wide: boolean }) {
  const reduced = useReducedMotionAfterMount();
  const [hover, setHover] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 28, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 300, damping: 28, mass: 0.5 });

  const follow = !reduced;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={reduced ? { duration: 0 } : { duration: 0.8, delay: (index % 2) * 0.1, ease }}
    >
      <Link href={`/work/${project.slug}`} className="group block">
        <div
          className={`relative overflow-hidden rounded-[28px] bg-ink sm:rounded-card ${
            wide ? "aspect-[4/3] md:aspect-[21/9]" : "aspect-[16/10]"
          } ${follow && hover ? "lg:cursor-none" : ""}`}
          onPointerEnter={(e) => {
            if (!follow || !isFinePointer(e)) return;
            const box = e.currentTarget.getBoundingClientRect();
            x.jump(e.clientX - box.left);
            y.jump(e.clientY - box.top);
            setHover(true);
          }}
          onPointerMove={(e) => {
            if (!follow || !isFinePointer(e)) return;
            const box = e.currentTarget.getBoundingClientRect();
            x.set(e.clientX - box.left);
            y.set(e.clientY - box.top);
          }}
          onPointerLeave={() => setHover(false)}
        >
          <BrandThumb
            project={project}
            sizes={wide ? "(min-width: 1280px) 1216px, 100vw" : "(min-width: 1024px) 60vw, (min-width: 768px) 50vw, 100vw"}
          />

          {/* Corner arrow — always there on touch / keyboard, hidden while the cursor bubble shows */}
          <span
            className={`absolute bottom-5 right-5 flex size-12 items-center justify-center rounded-full ${project.brand ? "bg-black text-paper" : "bg-accent text-on-accent"} transition-[opacity,transform] duration-300 sm:bottom-7 sm:right-7 ${
              hover ? "scale-75 opacity-0" : "group-hover:rotate-45"
            }`}
          >
            <ArrowUpRight className="size-5" />
          </span>

          {/* Cursor bubble */}
          <motion.span
            aria-hidden="true"
            style={{ left: sx, top: sy }}
            animate={{ scale: hover ? 1 : 0, opacity: hover ? 1 : 0 }}
            transition={{ duration: 0.35, ease }}
            className="pointer-events-none absolute z-10 -ml-12 -mt-12 hidden size-24 items-center justify-center rounded-full bg-accent text-center text-[11px] font-bold uppercase leading-tight tracking-[0.12em] text-on-accent lg:flex"
          >
            {workPage.cardHover}
          </motion.span>
        </div>

        {/* Words */}
        <div className="mt-6 flex items-start justify-between gap-6">
          <div className="min-w-0">
            <h3 className="font-display text-[clamp(1.35rem,2vw,1.9rem)] font-semibold leading-none tracking-[-0.02em]">
              <span className="relative inline-block">
                {project.title}
                <span className="absolute -bottom-1 left-0 h-[3px] w-full origin-left scale-x-0 rounded-full bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
              </span>
            </h3>
            <p className="mt-3 line-clamp-2 max-w-xl text-[15px] leading-relaxed text-muted">
              {project.headline ?? project.summary}
            </p>
          </div>
          <span className="mt-1 shrink-0 text-xs font-semibold uppercase tracking-[0.16em] text-ink/50">
            {project.country} · {project.year}
          </span>
        </div>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.services.map((s) => (
            <li
              key={s}
              className="rounded-full border border-line px-3 py-1 text-xs font-medium text-ink/70 transition-colors duration-300 group-hover:border-ink/25"
            >
              {shortService[s] ?? s}
            </li>
          ))}
        </ul>
      </Link>
    </motion.div>
  );
}
