"use client";

import { useMemo, useRef, useState, type PointerEvent, type SVGProps } from "react";
import BrandThumb from "@/components/work/BrandThumb";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import type { Project } from "@/content/projects";
import { services, workPage } from "@/content/site";
import { ArrowUpRight, Grid, serviceIcons } from "@/components/icons";
import { primaryService } from "@/content/projects/stats";

const ease = [0.22, 1, 0.36, 1] as const;
type View = "grid" | "index";

const pad = (n: number) => String(n).padStart(2, "0");
const isFinePointer = (e: PointerEvent) => e.pointerType === "mouse" || e.pointerType === "pen";

/* Short service names for chips and the index table */
const shortService = Object.fromEntries(
  services.map((s) => [s.slug, s.title.replace(/ Development$/, "")]),
) as Record<string, string>;

export default function WorkExplorer({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<string>("all");
  const [view, setView] = useState<View>("grid");
  const reduced = useReducedMotion();

  const filters = useMemo(
    () => [
      { slug: "all", title: workPage.filterAll, icon: null as string | null, count: projects.length },
      ...services.map((s) => ({
        slug: s.slug,
        title: shortService[s.slug],
        icon: s.icon as string | null,
        count: projects.filter((p) => (p.services as string[]).includes(s.slug)).length,
      })),
    ],
    [projects],
  );

  const filtered =
    active === "all"
      ? projects
      : projects.filter((p) => (p.services as string[]).includes(active));

  return (
    <div>
      {/* ---------- Sticky toolbar ---------- */}
      <div className="sticky top-[84px] z-30 -mx-1 sm:mx-0">
        <div className="flex flex-col gap-3 rounded-[24px] border border-line bg-card p-2 shadow-[0_12px_30px_rgba(20,52,58,0.06)] xl:flex-row xl:items-center xl:justify-between xl:rounded-full">
          <div
            role="tablist"
            aria-label={workPage.filterLabel}
            className="flex min-w-0 gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                  disabled={f.count === 0}
                  onClick={() => setActive(f.slug)}
                  className={`relative flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-35 ${
                    isActive ? "text-on-accent" : "text-ink/65 hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-filter-pill"
                      className="absolute inset-0 rounded-full bg-accent"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                  {Icon && <Icon className="relative size-4 xl:hidden" />}
                  <span className="relative">{f.title}</span>
                  <span
                    className={`relative text-[11px] font-bold tabular-nums ${
                      isActive ? "text-on-accent/70" : "text-ink/35"
                    }`}
                  >
                    {pad(f.count)}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center justify-between gap-4 px-2 xl:justify-end xl:px-0">
            <p className="whitespace-nowrap text-sm text-muted xl:sr-only" aria-live="polite">
              {workPage.showing}{" "}
              <span className="font-semibold tabular-nums text-ink">{pad(filtered.length)}</span>{" "}
              {workPage.projectsWord}
            </p>
            <div
              role="group"
              aria-label={workPage.viewLabel}
              className="flex rounded-full bg-paper p-1"
            >
              {(["grid", "index"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={view === v}
                  onClick={() => setView(v)}
                  className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-300 ${
                    view === v ? "text-paper" : "text-ink/55 hover:text-ink"
                  }`}
                >
                  {view === v && (
                    <motion.span
                      layoutId="work-view-pill"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                  {v === "grid" ? (
                    <Grid className="relative size-3.5" />
                  ) : (
                    <ListIcon className="relative size-3.5" />
                  )}
                  <span className="relative">
                    {v === "grid" ? workPage.viewGrid : workPage.viewIndex}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ---------- Results ---------- */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${view}-${active}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={reduced ? { duration: 0 } : { duration: 0.45, ease }}
          className="mt-12 sm:mt-16"
        >
          {filtered.length === 0 ? (
            <p className="py-24 text-center text-muted">{workPage.empty}</p>
          ) : view === "grid" ? (
            <ProjectGrid projects={filtered} />
          ) : (
            <ProjectIndex projects={filtered} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* =========================================================
   GRID — editorial rows that alternate wide / narrow
   ========================================================= */
const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-y-20">
      {projects.map((project, i) => {
        /* A lone last card fills the whole row */
        const lone = i === projects.length - 1 && i % 2 === 0;
        return (
          <li
            key={project.slug}
            className={lone ? "md:col-span-2 lg:col-span-12" : SPANS[i % 4]}
          >
            <ProjectCard project={project} index={i} wide={lone} />
          </li>
        );
      })}
    </ul>
  );
}

function ProjectCard({ project, index, wide }: { project: Project; index: number; wide: boolean }) {
  const reduced = useReducedMotion();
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
            wide ? "aspect-[4/3] md:aspect-[21/9]" : "aspect-[4/3] lg:aspect-auto lg:h-[480px]"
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
            wide={wide}
            sizes={wide ? "(min-width: 1280px) 1216px, 100vw" : "(min-width: 1024px) 60vw, (min-width: 768px) 50vw, 100vw"}
          />

          {/* Number + year chips */}
          <div className="absolute inset-x-4 top-4 flex items-start justify-between sm:inset-x-5 sm:top-5">
            <span className="rounded-full bg-black px-3.5 py-1.5 font-display text-sm font-bold tabular-nums text-paper">
              {pad(index + 1)}
            </span>
            <span className="rounded-full bg-card px-3.5 py-1.5 text-xs font-semibold text-ink">
              {project.year}
            </span>
          </div>

          {/* Corner arrow — always there on touch / keyboard, hidden while the cursor bubble shows */}
          <span
            className={`absolute bottom-4 right-4 flex size-12 items-center justify-center rounded-full ${project.brand ? "bg-black text-paper" : "bg-accent text-on-accent"} transition-[opacity,transform] duration-300 sm:bottom-5 sm:right-5 ${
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
            {project.country}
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

/* =========================================================
   INDEX — big type list with a floating preview on hover
   ========================================================= */
function ProjectIndex({ projects }: { projects: Project[] }) {
  const reduced = useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<Project | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 26, mass: 0.6 });
  const cols = workPage.indexColumns;

  const track = (e: PointerEvent) => {
    const box = listRef.current?.getBoundingClientRect();
    if (!box) return;
    x.set(e.clientX - box.left);
    y.set(e.clientY - box.top);
  };

  return (
    <div
      ref={listRef}
      className="relative"
      onPointerMove={(e) => isFinePointer(e) && track(e)}
      onPointerLeave={() => setHovered(null)}
    >
      {/* Column headings */}
      <div className="hidden grid-cols-[72px_1.7fr_1fr_0.7fr_0.4fr_56px] gap-6 border-b border-ink pb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted lg:grid">
        <span>{cols.no}</span>
        <span>{cols.project}</span>
        <span>{cols.service}</span>
        <span>{cols.country}</span>
        <span>{cols.year}</span>
        <span />
      </div>

      <ul>
        {projects.map((project, i) => (
          <motion.li
            key={project.slug}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduced ? { duration: 0 } : { duration: 0.6, delay: i * 0.04, ease }}
          >
            <Link
              href={`/work/${project.slug}`}
              onPointerEnter={(e) => {
                if (reduced || !isFinePointer(e)) return;
                if (!hovered) {
                  const box = listRef.current?.getBoundingClientRect();
                  if (box) {
                    x.jump(e.clientX - box.left);
                    y.jump(e.clientY - box.top);
                  }
                }
                setHovered(project);
              }}
              className={`group relative grid grid-cols-[64px_1fr_40px] items-center gap-4 overflow-hidden border-b border-line py-5 sm:gap-6 sm:py-7 lg:grid-cols-[72px_1.7fr_1fr_0.7fr_0.4fr_56px] ${hovered ? "lg:cursor-none" : ""}`}
            >
              {/* Accent fill that rises on hover */}
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
              />

              {/* Number on desktop, thumbnail on smaller screens */}
              <span className="relative hidden font-display text-sm font-bold tabular-nums text-muted transition-colors group-hover:text-on-accent lg:block lg:pl-3">
                {pad(i + 1)}
              </span>
              <span className="relative block aspect-[4/3] w-16 overflow-hidden rounded-[10px] bg-ink lg:hidden">
                <Image
                  src={project.cover.src}
                  alt=""
                  fill
                  sizes="64px"
                  style={{ objectPosition: project.cover.position ?? "center" }}
                  className="object-cover"
                />
              </span>

              <span className="relative min-w-0">
                <span className="block text-balance font-display text-[clamp(1.3rem,2.6vw,2.2rem)] font-semibold leading-[1.1] tracking-[-0.02em] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 lg:group-hover:translate-x-4">
                  {project.title}
                </span>
                <span className="mt-1.5 block text-xs text-muted transition-colors group-hover:text-on-accent/75 lg:hidden">
                  {primaryService(project)} · {project.country} · {project.year}
                </span>
              </span>

              <span className="relative hidden text-sm font-medium text-ink/75 transition-colors group-hover:text-on-accent lg:block">
                {project.services.map((s) => shortService[s] ?? s).join(", ")}
              </span>
              <span className="relative hidden text-sm font-medium text-ink/75 transition-colors group-hover:text-on-accent lg:block">
                {project.country}
              </span>
              <span className="relative hidden text-sm font-medium tabular-nums text-ink/75 transition-colors group-hover:text-on-accent lg:block">
                {project.year}
              </span>

              <span className="relative flex size-10 items-center justify-center justify-self-end rounded-full border border-line transition-[background-color,border-color,color,transform] duration-300 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-paper lg:mr-3 lg:size-12">
                <ArrowUpRight className="size-4 lg:size-5" />
              </span>
            </Link>
          </motion.li>
        ))}
      </ul>

      {/* Floating preview that follows the cursor (desktop, motion allowed) */}
      <motion.div
        aria-hidden="true"
        style={{ left: sx, top: sy }}
        animate={{ scale: hovered ? 1 : 0.6, opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.35, ease }}
        className="pointer-events-none absolute z-20 -ml-[170px] -mt-[128px] hidden h-[256px] w-[340px] overflow-hidden rounded-[22px] bg-ink shadow-[0_30px_60px_rgba(20,52,58,0.3)] lg:block"
      >
        <AnimatePresence initial={false}>
          {hovered && (
            <motion.div
              key={hovered.slug}
              initial={{ opacity: 0, scale: 1.12 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease }}
              className="absolute inset-0"
            >
              <Image
                src={hovered.cover.src}
                alt=""
                fill
                sizes="340px"
                style={{ objectPosition: hovered.cover.position ?? "center" }}
                className="object-cover"
              />
            </motion.div>
          )}
        </AnimatePresence>
        <span className="absolute bottom-3 left-3 rounded-full bg-black px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-paper">
          {workPage.cardHover}
        </span>
      </motion.div>
    </div>
  );
}

function ListIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true" {...props}>
      <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
    </svg>
  );
}
