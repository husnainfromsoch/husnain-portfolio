"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { Project } from "@/content/projects/types";
import { workPage } from "@/content/site";
import { Button, Container, Eyebrow } from "@/components/ui";
import { ArrowLeft, ArrowRight, ArrowUpRight, Briefcase, Sparkle } from "@/components/icons";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/about/CountUp";
import { WordsReveal } from "@/components/TextReveal";
import ScrollRevealText from "@/components/ScrollRevealText";
import CaseGallery from "@/components/work/CaseGallery";

const ease = [0.22, 1, 0.36, 1] as const;

/** "https://www.site.com/" -> "site.com" */
function domainOf(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

/* One editorial row: small numbered label on the left, content on the right,
   separated from the row above by a hairline. */
function StoryRow({ n, label, children }: { n: string; label: string; children: ReactNode }) {
  return (
    <div className="grid gap-5 border-t border-line py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-16">
      <Reveal>
        <p className="flex items-baseline gap-3 lg:sticky lg:top-28">
          <span className="font-display text-sm font-bold text-accent-text">{n}</span>
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-ink">{label}</span>
        </p>
      </Reveal>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/* Numbered list in the same editorial style */
function RuledList({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((item, i) => (
        <Reveal
          key={item}
          as="li"
          delay={Math.min(i, 4) * 0.05}
          className="flex gap-6 border-b border-line py-5 first:pt-0 last:border-b-0 last:pb-0"
        >
          <span className="w-7 shrink-0 pt-1 font-display text-sm font-bold text-accent-text">
            {String(i + 1).padStart(2, "0")}
          </span>
          <p className="text-lg leading-relaxed text-ink/85 sm:text-xl">{item}</p>
        </Reveal>
      ))}
    </ul>
  );
}

/* Big uncropped screenshot in a browser frame. It grows from slightly smaller
   to full size as it scrolls into view. */
function Showcase({ shot, url }: { shot: Project["images"][number]; url?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.2"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [40, 0]);

  return (
    <div ref={ref}>
      <motion.div
        style={reduced ? undefined : { scale, y }}
        className="overflow-hidden rounded-[14px] border border-line bg-card shadow-[0_40px_80px_-30px_rgba(14,14,14,0.35)]"
      >
        {/* Browser bar */}
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="size-2.5 rounded-full bg-ink/15" />
          <span className="size-2.5 rounded-full bg-ink/15" />
          <span className="size-2.5 rounded-full bg-ink/15" />
          {url && (
            <span className="mx-auto truncate rounded-full bg-paper px-4 py-1 text-xs font-medium text-muted">
              {domainOf(url)}
            </span>
          )}
        </div>
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          sizes="(min-width: 1280px) 1216px, 100vw"
          quality={90}
          priority
          className="block h-auto w-full"
        />
      </motion.div>
    </div>
  );
}

/* One copy of the marquee row; rendered twice for a seamless loop */
function TagRow({ items, hidden }: { items: string[]; hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <li key={`${item}-${i}`} className="flex items-center">
          <span className="whitespace-nowrap px-6 font-display text-2xl font-bold tracking-[-0.03em] text-paper sm:px-9 sm:text-4xl">
            {item}
          </span>
          <Sparkle className="size-5 shrink-0 text-accent sm:size-6" />
        </li>
      ))}
    </ul>
  );
}

/* Dark strip of services and tools scrolling sideways */
function TagMarquee({ items }: { items: string[] }) {
  const row = [...items, ...items, ...items];
  return (
    <div className="flex overflow-hidden bg-ink py-6 sm:py-8">
      <div
        className="animate-marquee flex min-w-max"
        style={{ "--marquee-duration": "40s" } as React.CSSProperties}
      >
        <TagRow items={row} />
        <TagRow items={row} hidden />
      </div>
    </div>
  );
}

export default function CaseStudyLayout({ project, next }: { project: Project; next: Project }) {
  const reduced = useReducedMotion();

  // The showcase uses a dedicated screenshot, or the first gallery image
  const showcase = project.showcase ?? project.images[0];
  const gallery = project.showcase ? project.images : project.images.slice(1);
  const tags = [...project.serviceLabel.split(",").map((s) => s.trim()), ...project.stack];
  const stats = project.stats ?? [];

  return (
    <>
      {/* ------------------------------- HERO -------------------------------- */}
      <section className="overflow-hidden pb-16 pt-8 sm:pb-24 sm:pt-12">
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

          <Reveal className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Eyebrow icon={Briefcase}>{project.serviceLabel}</Eyebrow>
            <p className="text-sm font-semibold text-muted sm:text-base">
              {project.title} · {project.country} · {project.year}
            </p>
          </Reveal>

          <h1 className="mt-7 max-w-6xl font-display text-[clamp(2.4rem,5.8vw,5.4rem)] font-bold leading-[1.0] tracking-[-0.045em]">
            <WordsReveal text={project.headline ?? project.title} stagger={0.04} delay={0.1} />
          </h1>

          <Reveal
            delay={0.2}
            className="mt-10 grid gap-8 border-t border-line pt-8 lg:mt-14 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-center"
          >
            <p className="max-w-2xl text-lg leading-relaxed text-ink/70 sm:text-xl">{project.summary}</p>
            <div className="flex flex-wrap items-center gap-4 lg:justify-end">
              <Button href="/contact">{workPage.bookCta}</Button>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-2 rounded-cta border border-ink/15 bg-card px-7 py-3.5 text-sm font-semibold text-ink transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-ink"
                >
                  {workPage.liveCta}
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              )}
            </div>
          </Reveal>

          {showcase && (
            <div className="mt-14 sm:mt-20">
              <Showcase shot={showcase} url={project.liveUrl} />
            </div>
          )}
        </Container>
      </section>

      <TagMarquee items={tags} />

      {/* ------------------------------- STORY ------------------------------- */}
      <section className="py-20 sm:py-28">
        <Container>
          {/* Info bar */}
          <Reveal>
            <dl className="grid grid-cols-2 gap-y-8 lg:grid-cols-[1fr_1fr_1.3fr_1.5fr_1.3fr] lg:gap-y-0 lg:divide-x lg:divide-line">
              {[
                { dt: "Client", dd: project.client },
                { dt: "Market", dd: project.market },
                { dt: "Industry", dd: project.industry },
                { dt: "My role", dd: project.role },
                { dt: workPage.stackLabel, dd: project.stack.join(", ") },
              ].map((row, i) => (
                <div
                  key={row.dt}
                  className={`pr-6 lg:px-7 lg:first:pl-0 lg:last:pr-0 ${i >= 3 ? "col-span-2 lg:col-span-1" : ""}`}
                >
                  <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">{row.dt}</dt>
                  <dd className="mt-2.5 text-[15px] font-semibold leading-snug text-ink">{row.dd}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="mt-14 sm:mt-20">
            <StoryRow n="01" label={workPage.problemLabel}>
              <ScrollRevealText
                text={project.problem}
                className="font-display text-[1.45rem] font-semibold leading-[1.4] tracking-[-0.02em] text-ink sm:text-[2rem]"
              />
            </StoryRow>
            <StoryRow n="02" label={workPage.solutionLabel}>
              <ScrollRevealText
                text={project.solution}
                className="font-display text-[1.45rem] font-semibold leading-[1.4] tracking-[-0.02em] text-ink sm:text-[2rem]"
              />
            </StoryRow>
            <StoryRow n="03" label={workPage.featuresLabel}>
              <RuledList items={project.keyFeatures} />
            </StoryRow>
            <StoryRow n="04" label={workPage.resultsLabel}>
              <RuledList items={project.results} />
            </StoryRow>
          </div>
        </Container>
      </section>

      {/* ------------------------------ NUMBERS ------------------------------
          Only shown when the project has real numbers in `stats`. */}
      {stats.length > 0 && (
        <section className="bg-ink py-20 text-paper sm:py-28">
          <Container>
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-paper/60">
                {workPage.numbersLabel}
              </p>
            </Reveal>
            <motion.dl
              className="mt-10 grid gap-10 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-paper/15"
              initial="hidden"
              whileInView="shown"
              viewport={{ once: true, amount: 0.4 }}
              transition={{ staggerChildren: 0.12 }}
            >
              {stats.map((s) => (
                <motion.div
                  key={s.label}
                  className="sm:px-10 sm:first:pl-0 sm:last:pr-0"
                  variants={
                    reduced
                      ? undefined
                      : { hidden: { opacity: 0, y: 24 }, shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }
                  }
                >
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block font-display text-[clamp(3.5rem,8vw,6.5rem)] font-bold leading-none tracking-[-0.05em] text-accent">
                      <CountUp value={s.value} />
                    </span>
                    <span className="mt-4 block max-w-[16rem] text-base leading-snug text-paper/75">{s.label}</span>
                  </dd>
                </motion.div>
              ))}
            </motion.dl>
          </Container>
        </section>
      )}

      {/* ------------------------------ GALLERY ------------------------------ */}
      {gallery.length > 0 && (
        <section className="border-t border-line py-20 sm:py-28">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <Reveal>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-text">
                    {workPage.galleryLabel}
                  </p>
                </Reveal>
                <h2 className="mt-4 font-display text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.04em]">
                  <WordsReveal text={workPage.galleryHeading} />
                </h2>
              </div>
              <Reveal>
                <p className="text-sm text-muted">
                  {String(gallery.length).padStart(2, "0")} screens · click to enlarge
                </p>
              </Reveal>
            </div>
            <div className="mt-12 sm:mt-16">
              <CaseGallery images={gallery} />
            </div>
          </Container>
        </section>
      )}

      {/* ------------------------------ CLOSING ------------------------------ */}
      <section className="border-t border-line py-20 sm:py-32">
        <Container>
          <ScrollRevealText
            text={project.closing}
            className="max-w-5xl font-display text-[clamp(1.8rem,4vw,3.4rem)] font-bold leading-[1.15] tracking-[-0.035em]"
          />
          <Reveal className="mt-10">
            <Button href="/contact">{workPage.closingCta}</Button>
          </Reveal>
        </Container>
      </section>

      {/* ------------------------------- NEXT -------------------------------- */}
      <section className="border-t border-line">
        <Link href={`/work/${next.slug}`} className="group block py-16 sm:py-24">
          <Container>
            <div className="flex items-center justify-between gap-8">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">{workPage.nextLabel}</p>
                <p className="mt-4 font-display text-[clamp(2.6rem,8vw,7rem)] font-bold leading-[0.95] tracking-[-0.05em] transition-colors duration-300 group-hover:text-accent-text">
                  {next.title}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-6">
                <div className="relative hidden aspect-[4/3] w-56 overflow-hidden rounded-[14px] border border-line transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105 lg:block">
                  <Image src={next.cover.src} alt={next.cover.alt} fill sizes="224px" className="object-cover" />
                </div>
                <span className="flex size-16 items-center justify-center rounded-full bg-ink text-paper transition-[transform,background-color] duration-300 group-hover:translate-x-1 group-hover:bg-accent group-hover:text-on-accent sm:size-20">
                  <ArrowRight className="size-6" />
                </span>
              </div>
            </div>
          </Container>
        </Link>
      </section>
    </>
  );
}
