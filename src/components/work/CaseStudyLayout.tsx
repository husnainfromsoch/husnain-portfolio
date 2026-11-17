"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import type { Project } from "@/content/projects/types";
import { workPage } from "@/content/site";
import { projectStats } from "@/content/projects/stats";
import { Button, Container, Eyebrow } from "@/components/ui";
import { ArrowLeft, ArrowRight, ArrowUpRight, Briefcase, Check, Grid, Store, Terminal, User, Website } from "@/components/icons";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/about/CountUp";
import { WordsReveal, LinesReveal } from "@/components/TextReveal";

const ease = [0.22, 1, 0.36, 1] as const;

const approach = [
  {
    title: "Map how it actually runs",
    description:
      "Before any code, I look at the real workflow — the tools, the manual steps, the bottlenecks that cost time or sales.",
  },
  {
    title: "Build the thing that fixes it",
    description:
      "Store, site or automation — built to match the brand and solve the specific problem, not a generic template.",
  },
  {
    title: "Launch and hand it over clean",
    description:
      "Tested on real devices, connected to the tools already in use, and explained in plain language — no black boxes.",
  },
];

/* Left-aligned section heading: small eyebrow + a heading that reveals
   word by word as it scrolls into view. Used for every major section
   below the hero so the page reads as one consistent system. */
function SectionHeading({
  eyebrow,
  icon,
  heading,
  invert = false,
}: {
  eyebrow: string;
  icon?: typeof Briefcase;
  heading: string;
  invert?: boolean;
}) {
  return (
    <Reveal>
      <p
        className={`inline-flex items-center gap-2.5 rounded-full border py-1.5 pl-1.5 pr-4 text-xs font-semibold uppercase tracking-[0.2em] ${
          invert ? "border-paper/15 bg-paper/5" : "border-line bg-card"
        }`}
      >
        <span
          className={`flex size-6 items-center justify-center rounded-full ${
            invert ? "bg-paper text-ink" : "bg-accent text-on-accent"
          }`}
        >
          {icon ? icon({ className: "size-3.5" }) : null}
        </span>
        {eyebrow}
      </p>
      <h2 className="mt-5 font-display text-[clamp(1.9rem,3.8vw,2.9rem)] font-bold leading-[1.04] tracking-[-0.035em]">
        <WordsReveal text={heading} />
      </h2>
    </Reveal>
  );
}

export default function CaseStudyLayout({
  project,
  next,
}: {
  project: Project;
  next: Project;
}) {
  const reduced = useReducedMotion();
  const processRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: processRef,
    offset: ["start 0.8", "end 0.6"],
  });

  const stats = projectStats(project);

  return (
    <>
      {/* ------------------------------- HERO -------------------------------- */}
      <section className="overflow-hidden pb-20 pt-8 sm:pb-24 sm:pt-12">
        <Container>
          <Reveal>
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-ink/70 transition-colors hover:text-ink"
            >
              <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
              {workPage.backLabel}
            </Link>
          </Reveal>

          <div className="mt-6 grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            {/* ------------------------------ Left: words ----------------------- */}
            <div>
              <Reveal>
                <Eyebrow icon={Briefcase}>{project.serviceLabel}</Eyebrow>

                <p className="mt-6 text-sm font-semibold text-muted sm:text-base">
                  {project.title} · {project.country} · {project.year}
                </p>

                <h1 className="mt-3 font-display text-[clamp(2.1rem,3.9vw,3.4rem)] font-bold leading-[1.03] tracking-[-0.04em]">
                  <LinesReveal lines={[project.headline ?? project.title]} />
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">
                  {project.summary}
                </p>
              </Reveal>

              {/* Headline numbers as clean rows — real stats, or simple project facts */}
              <motion.dl
                className="mt-9 max-w-xl"
                initial="hidden"
                whileInView="shown"
                viewport={{ once: true, amount: 0.6 }}
                transition={{ staggerChildren: 0.1, delayChildren: 0.1 }}
              >
                {stats.map((s) => (
                  <motion.div
                    key={s.label}
                    className="flex items-baseline gap-5 border-b border-line py-4"
                    variants={
                      reduced
                        ? undefined
                        : {
                            hidden: { opacity: 0, y: 12 },
                            shown: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
                          }
                    }
                  >
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="contents">
                      <span className="min-w-[3.5rem] font-display text-2xl font-bold leading-none tracking-[-0.03em] text-accent-text sm:text-3xl">
                        <CountUp value={s.value} />
                      </span>
                      <span className="text-sm text-ink/75 sm:text-base">{s.label}</span>
                    </dd>
                  </motion.div>
                ))}
              </motion.dl>

              <Reveal>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <Button href="/contact">Book a free call</Button>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group inline-flex items-center gap-2 rounded-cta border border-ink/15 bg-card px-7 py-3.5 text-sm font-semibold text-ink transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-ink"
                    >
                      Visit the live site
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  )}
                </div>
              </Reveal>
            </div>

            {/* ------------- Right: one tall, vertical image, starting level with the text -------------
                A project's own heroImage is shown whole at its real shape (nothing cropped);
                projects without one show their cover in a tall frame. No tilt, so screenshots stay sharp. */}
            <Reveal delay={0.15}>
              <div className="mx-auto w-full max-w-[560px] lg:mr-0">
                {project.heroImage ? (
                  <Image
                    src={project.heroImage.src}
                    alt={project.heroImage.alt}
                    width={project.heroImage.width ?? 1600}
                    height={project.heroImage.height ?? 2000}
                    sizes="(min-width: 1024px) 560px, 100vw"
                    quality={90}
                    priority
                    className="block h-auto w-full rounded-btn border border-line shadow-[0_24px_50px_rgba(14,14,14,0.12)]"
                  />
                ) : (
                  <div className="relative aspect-[6/7] w-full overflow-hidden rounded-btn border border-line bg-accent-soft shadow-[0_24px_50px_rgba(14,14,14,0.12)]">
                    <Image
                      src={project.cover.src}
                      alt={project.cover.alt}
                      fill
                      sizes="(min-width: 1024px) 560px, 100vw"
                      quality={90}
                      priority
                      style={{ objectPosition: project.cover.position ?? "center" }}
                      className="object-cover"
                    />
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ------------------------------- GALLERY ------------------------------ */}
      {project.images.length > 0 && (
        <section className="border-t border-line py-20 sm:py-28">
          <Container>
            <SectionHeading eyebrow="Selected views" icon={Grid} heading={`More of ${project.title}`} />

            <div className="mt-12 grid grid-cols-2 gap-5">
              {project.images.map((img, i) => (
                <Reveal
                  key={img.src + i}
                  delay={(i % 2) * 0.08}
                  className="group relative aspect-[4/3] overflow-hidden rounded-card bg-accent-soft"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1024px) 45vw, 45vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/10" />
                  <span className="pointer-events-none absolute bottom-3 right-3 flex size-8 items-center justify-center rounded-full bg-card/90 text-ink opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
                    <ArrowUpRight className="size-4" />
                  </span>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* ------------------------------- OVERVIEW ------------------------------ */}
      <section className="border-t border-line py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow={workPage.overviewEyebrow} icon={Briefcase} heading={workPage.overviewHeading} />

          {/* Challenge (light) -> What I built (dark): two cards with an arrow bridging them */}
          <div className="relative mt-12 grid gap-5 sm:mt-14 lg:grid-cols-2">
            <Reveal className="h-full">
              <article className="flex h-full flex-col rounded-card border border-line bg-card p-8 sm:p-10">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full border border-ink/15 font-display text-sm font-bold">
                    01
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-text">
                    {workPage.problemLabel}
                  </p>
                </div>
                <p className="mt-8 font-display text-[1.3rem] font-semibold leading-[1.45] tracking-[-0.015em] text-ink sm:text-[1.5rem]">
                  {project.problem}
                </p>
              </article>
            </Reveal>

            {/* Arrow between the cards (desktop only) */}
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 z-10 hidden size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-paper bg-accent text-on-accent shadow-[0_10px_24px_rgba(14,14,14,0.18)] lg:flex"
            >
              <ArrowRight className="size-5" />
            </span>

            <Reveal delay={0.1} className="h-full">
              <article className="flex h-full flex-col rounded-card bg-ink p-8 text-paper sm:p-10">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full bg-accent font-display text-sm font-bold text-on-accent">
                    02
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                    {workPage.solutionLabel}
                  </p>
                </div>
                <p className="mt-8 font-display text-[1.3rem] font-semibold leading-[1.45] tracking-[-0.015em] text-paper/90 sm:text-[1.5rem]">
                  {project.solution}
                </p>
              </article>
            </Reveal>
          </div>

          {/* Project details as a bento grid of tiles */}
          <motion.dl
            className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.08 }}
          >
            {[
              { dt: "Client", dd: project.client, icon: User },
              { dt: "Market", dd: project.market, icon: Website },
              { dt: "Industry", dd: project.industry, icon: Store },
              { dt: "My role", dd: project.role, icon: Briefcase },
            ].map((row) => (
              <motion.div
                key={row.dt}
                variants={
                  reduced
                    ? undefined
                    : { hidden: { opacity: 0, y: 18 }, shown: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }
                }
                className="group flex flex-col rounded-[28px] border border-line bg-card p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(14,14,14,0.08)] sm:p-7"
              >
                <span className="flex size-11 items-center justify-center rounded-full bg-accent-soft text-accent-text transition-colors duration-300 group-hover:bg-accent group-hover:text-on-accent">
                  <row.icon className="size-5" />
                </span>
                <dt className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-muted">{row.dt}</dt>
                <dd className="mt-2 font-display text-lg font-bold leading-snug tracking-[-0.02em]">{row.dd}</dd>
              </motion.div>
            ))}

            {/* Stack: wide tile with the tools as chips */}
            <motion.div
              variants={
                  reduced
                    ? undefined
                    : { hidden: { opacity: 0, y: 18 }, shown: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }
                }
              className={`flex flex-col rounded-[28px] border border-line bg-card p-6 sm:col-span-2 sm:p-7 ${
                project.liveUrl ? "" : "lg:col-span-4"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-full bg-accent-soft text-accent-text">
                  <Terminal className="size-5" />
                </span>
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">{workPage.stackLabel}</dt>
              </div>
              <dd className="mt-6 flex flex-wrap gap-2.5">
                {project.stack.map((tool) => (
                  <span
                    key={tool}
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 text-sm font-semibold"
                  >
                    <span className="size-2 shrink-0 rounded-full bg-accent" />
                    {tool}
                  </span>
                ))}
              </dd>
            </motion.div>

            {/* Live site: solid accent tile */}
            {project.liveUrl && (
              <motion.div variants={
                  reduced
                    ? undefined
                    : { hidden: { opacity: 0, y: 18 }, shown: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }
                } className="sm:col-span-2">
                <dt className="sr-only">{workPage.liveLabel}</dt>
                <dd className="h-full">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex h-full items-center justify-between gap-6 rounded-[28px] bg-accent p-6 text-on-accent transition-transform duration-300 hover:-translate-y-1 sm:p-7"
                  >
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold uppercase tracking-[0.2em] opacity-80">
                        {workPage.liveLabel}
                      </span>
                      <span className="mt-2 block break-words font-display text-2xl font-bold tracking-[-0.03em] sm:text-3xl">
                        {project.liveUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                      </span>
                    </span>
                    <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-ink text-paper transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight className="size-6" />
                    </span>
                  </a>
                </dd>
              </motion.div>
            )}
          </motion.dl>
        </Container>
      </section>

      {/* -------------------------------- APPROACH ------------------------------ */}
      <section className="border-t border-line bg-card py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="How I worked on this" icon={Grid} heading="Same process, every time" />

          <motion.ol
            ref={processRef}
            className="relative mx-auto mt-14 grid gap-5 sm:mt-16 sm:grid-cols-3"
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, amount: 0.1 }}
            transition={{ staggerChildren: 0.12 }}
          >
            {approach.map((step, i) => (
              <motion.li
                key={step.title}
                variants={
                  reduced
                    ? undefined
                    : { hidden: { opacity: 0, y: 24 }, shown: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }
                }
                className="group relative overflow-hidden rounded-card border border-line bg-paper p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-ink/20 hover:shadow-[0_18px_40px_rgba(12,4,7,0.08)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-3 -top-6 font-display text-[6rem] font-bold leading-none text-ink/[0.04] transition-colors duration-300 group-hover:text-accent/10"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="relative z-10 flex size-11 items-center justify-center rounded-full border border-line bg-card font-display text-sm font-bold tracking-[-0.02em] transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="relative z-10 mt-5 font-display text-xl font-bold tracking-[-0.02em]">
                  {step.title}
                </h3>
                <p className="relative z-10 mt-2.5 text-[15px] leading-relaxed text-ink/75">
                  {step.description}
                </p>
              </motion.li>
            ))}
          </motion.ol>
        </Container>
      </section>

      {/* --------------------------------- KEY FEATURES ------------------------ */}
      <section className="border-t border-line py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="What I built" icon={Briefcase} heading="Everything that shipped" />

          <ul className="mt-12 grid gap-5 sm:grid-cols-2">
            {project.keyFeatures.map((feature, i) => (
              <Reveal
                key={feature}
                as="li"
                delay={(i % 2) * 0.08}
                className="group relative overflow-hidden flex items-start gap-4 rounded-card border border-line bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-[0_18px_40px_rgba(12,4,7,0.08)]"
              >
                <span
                  aria-hidden="true"
                  className="flex size-9 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-bold text-paper transition-colors duration-300 group-hover:bg-accent group-hover:text-on-accent"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-[15px] leading-relaxed text-ink/80 sm:text-base">
                  {feature}
                </p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* ---------------------------------- RESULTS --------------------------- */}
      <section className="relative overflow-hidden border-y border-line bg-ink py-20 text-paper sm:py-28">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 -z-0 size-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 opacity-40 blur-[100px]"
        />
        <Container>
          <div className="relative text-center">
            <SectionHeadingCentered eyebrow={workPage.resultsLabel} heading="Real, measurable outcomes" />
          </div>

          <ul
            className={`relative mx-auto mt-14 grid gap-5 ${
              project.results.length > 1 ? "max-w-3xl sm:grid-cols-2" : "max-w-xl"
            }`}
          >
            {project.results.map((r, i) => (
              <Reveal
                key={r}
                as="li"
                delay={(i % 2) * 0.08}
                className="flex h-full items-start gap-4 rounded-card border border-paper/15 bg-paper/[0.04] p-7 text-left backdrop-blur-sm"
              >
                <span
                  aria-hidden="true"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent"
                >
                  <Check className="size-4" />
                </span>
                <p className="text-base leading-relaxed text-paper/90 sm:text-lg">{r}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* --------------------------------- NEXT -------------------------------- */}
      <section className="border-t border-line py-20 sm:py-24">
        <Container>
          <Reveal>
            <p className="mx-auto max-w-2xl text-center text-base leading-relaxed text-ink/75 sm:text-lg">
              {project.closing}
            </p>
          </Reveal>

          <Reveal delay={0.05} className="mt-14">
            <Link
              href={`/work/${next.slug}`}
              className="group flex items-center justify-between gap-6 rounded-card border border-line bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-[0_18px_40px_rgba(12,4,7,0.08)] sm:p-7"
            >
              <div className="flex items-center gap-5 sm:gap-7">
                <div className="relative hidden size-20 shrink-0 overflow-hidden rounded-btn bg-accent-soft sm:block">
                  <Image
                    src={next.cover.src}
                    alt={next.cover.alt}
                    fill
                    sizes="80px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                    {workPage.nextLabel}
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold tracking-[-0.03em] transition-colors group-hover:text-accent-text sm:text-4xl">
                    {next.title}
                  </p>
                </div>
              </div>
              <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-ink text-paper transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-accent group-hover:text-on-accent">
                <ArrowRight className="size-5" />
              </span>
            </Link>
          </Reveal>

          <Reveal delay={0.1} className="mt-14 flex justify-center">
            <Button href="/contact">Start a project like this</Button>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

/** Centered variant of SectionHeading, for the dark Results band. */
function SectionHeadingCentered({ eyebrow, heading }: { eyebrow: string; heading: string }) {
  return (
    <Reveal>
      <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-paper/60">
        {eyebrow}
      </p>
      <h2 className="mx-auto mt-4 max-w-lg font-display text-[clamp(1.9rem,3.8vw,2.9rem)] font-bold leading-[1.04] tracking-[-0.035em]">
        <WordsReveal text={heading} />
      </h2>
    </Reveal>
  );
}
