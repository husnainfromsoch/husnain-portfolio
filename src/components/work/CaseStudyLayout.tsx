"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Project } from "@/content/projects/types";
import { projects } from "@/content/projects";
import { primaryService, projectStats } from "@/content/projects/stats";
import { workPage } from "@/content/site";
import { Button, Container, Eyebrow } from "@/components/ui";
import { ArrowLeft, ArrowRight, ArrowUpRight, Briefcase, Check, Sparkle } from "@/components/icons";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/about/CountUp";
import CaseGallery from "@/components/work/CaseGallery";

/** "https://www.site.com/" -> "site.com" */
function domainOf(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

/** "Title: description" -> ["Title", "Description"]; no short title -> [text, ""] */
function splitFeature(text: string): [string, string] {
  const i = text.indexOf(":");
  if (i <= 0 || i > 60) return [text, ""];
  const rest = text.slice(i + 1).trim();
  return [text.slice(0, i), rest.charAt(0).toUpperCase() + rest.slice(1)];
}

/* One part of the story: number + short accent rule, a real heading, then content.
   Parts after the first get a hairline above them. */
function StoryPart({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <Reveal className="border-t border-line pt-10 first:border-t-0 first:pt-0 sm:pt-12">
      <div className="flex items-center gap-3">
        <span className="font-display text-sm font-bold text-accent-text">{n}</span>
        <span className="h-px w-8 bg-accent" aria-hidden="true" />
      </div>
      <h2 className="mt-3 font-display text-[1.7rem] font-bold leading-tight tracking-[-0.03em] sm:text-[2rem]">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </Reveal>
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

export default function CaseStudyLayout({ project }: { project: Project; next?: Project }) {
  // Four other projects, continuing from this one in the Work order
  const at = projects.findIndex((p) => p.slug === project.slug);
  const moreWork = [1, 2, 3, 4]
    .map((k) => projects[(at + k) % projects.length])
    .filter((p, i, arr) => p.slug !== project.slug && arr.indexOf(p) === i);

  // Right side of the hero: the project's own hero shots, or its first two gallery images.
  const heroShots = project.hero ?? project.images.slice(0, 2);
  const gallery = project.hero ? project.images : project.images.slice(2);
  const stats = projectStats(project);
  const tags = [...project.serviceLabel.split(",").map((s) => s.trim()), ...project.stack];

  return (
    <>
      {/* ------------------------------- HERO --------------------------------
          Words on the left; on the right, a vertical column of whole
          screenshots stacked one above the other (nothing cropped). */}
      <section className="pb-16 pt-8 sm:pb-20 sm:pt-12">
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

          <div className="mt-8 grid items-start gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
            {/* Left: words */}
            <Reveal>
              <Eyebrow icon={Briefcase}>{project.serviceLabel}</Eyebrow>

              <p className="mt-6 text-sm font-semibold text-muted sm:text-base">
                {project.title} · {project.country} · {project.year}
              </p>

              <h1 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.06] tracking-[-0.035em]">
                {project.headline ?? project.title}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">{project.summary}</p>

              {/* Numbers: clean rows, no boxes */}
              <dl className="mt-8 max-w-xl border-t border-line">
                {stats.map((s) => (
                  <div key={s.label} className="flex items-baseline gap-5 border-b border-line py-3.5">
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="contents">
                      <span className="min-w-[3rem] font-display text-2xl font-bold leading-none tracking-[-0.03em] text-accent-text">
                        <CountUp value={s.value} />
                      </span>
                      <span className="text-sm text-ink/75 sm:text-base">{s.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-4">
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

            {/* Right: vertical stack of whole screenshots */}
            {heroShots.length > 0 && (
              <Reveal delay={0.1} className="mx-auto flex w-full max-w-[560px] flex-col gap-4 lg:mr-0">
                {heroShots.map((shot, i) => (
                  <Image
                    key={shot.src}
                    src={shot.src}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    sizes="(min-width: 1024px) 560px, 100vw"
                    quality={90}
                    priority={i === 0}
                    className="block h-auto w-full rounded-[10px] border border-line shadow-[0_18px_40px_-20px_rgba(14,14,14,0.3)]"
                  />
                ))}
              </Reveal>
            )}
          </div>
        </Container>
      </section>

      <TagMarquee items={tags} />

      {/* ------------------------------- STORY ------------------------------- */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Sidebar: project details, sticky on desktop */}
            <aside className="lg:col-span-4">
              <Reveal className="lg:sticky lg:top-28">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-text">
                  {workPage.detailsLabel}
                </p>
                <dl className="mt-5 border-t border-line">
                  {[
                    { dt: "Client", dd: project.client },
                    { dt: "Market", dd: project.market },
                    { dt: "Industry", dd: project.industry },
                    { dt: "My role", dd: project.role },
                  ].map((row) => (
                    <div key={row.dt} className="border-b border-line py-4">
                      <dt className="text-xs font-medium uppercase tracking-[0.18em] text-muted">{row.dt}</dt>
                      <dd className="mt-1.5 text-[15px] font-semibold leading-snug text-ink">{row.dd}</dd>
                    </div>
                  ))}
                  <div className="border-b border-line py-4">
                    <dt className="text-xs font-medium uppercase tracking-[0.18em] text-muted">{workPage.stackLabel}</dt>
                    <dd className="mt-3 flex flex-wrap gap-2">
                      {project.stack.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border border-line bg-card px-3 py-1 text-xs font-semibold text-ink"
                        >
                          {tool}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink"
                  >
                    <span className="border-b border-ink/30 pb-0.5 transition-colors group-hover:border-accent group-hover:text-accent-text">
                      {domainOf(project.liveUrl)}
                    </span>
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                )}
              </Reveal>
            </aside>

            {/* The story */}
            <div className="space-y-12 lg:col-span-8 sm:space-y-14">
              <StoryPart n="01" title={workPage.problemLabel}>
                <p className="border-l-2 border-accent pl-5 font-display text-xl font-medium leading-[1.5] tracking-[-0.01em] text-ink sm:pl-6 sm:text-[1.45rem]">
                  {project.problem}
                </p>
              </StoryPart>

              <StoryPart n="02" title={workPage.solutionLabel}>
                <p className="text-lg leading-relaxed text-ink/75 sm:text-[1.15rem]">{project.solution}</p>
              </StoryPart>

              <StoryPart n="03" title={workPage.featuresLabel}>
                <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
                  {project.keyFeatures.map((feature) => {
                    const [title, desc] = splitFeature(feature);
                    return (
                      <li key={feature} className="flex gap-4">
                        <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-text">
                          <Check className="size-4" />
                        </span>
                        <div>
                          <p className={`leading-snug text-ink ${desc ? "font-semibold" : "font-medium"}`}>{title}</p>
                          {desc && <p className="mt-1.5 text-[15px] leading-relaxed text-ink/65">{desc}</p>}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </StoryPart>

              <StoryPart n="04" title={workPage.resultsLabel}>
                <ul className="space-y-5">
                  {project.results.map((result) => (
                    <li key={result} className="flex gap-4">
                      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent">
                        <Check className="size-4" />
                      </span>
                      <p className="text-lg font-medium leading-relaxed text-ink">{result}</p>
                    </li>
                  ))}
                </ul>
              </StoryPart>
            </div>
          </div>
        </Container>
      </section>

      {/* ------------------------------ PROCESS ------------------------------
          Three steps on one connected line, on the dark band. No cards. */}
      <section className="bg-ink py-20 text-paper sm:py-28">
        <Container>
          <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">{workPage.processLabel}</p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-bold leading-[1.05] tracking-[-0.035em]">
                {workPage.processHeading}
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-paper/65 lg:col-span-5 lg:justify-self-end">
              {workPage.processSub}
            </p>
          </Reveal>

          <ol className="mt-14 grid gap-12 sm:mt-16 md:grid-cols-3 md:gap-10">
            {workPage.process.map((step, i) => (
              <Reveal key={step.title} as="li" delay={i * 0.1} className="relative">
                {/* Node + connecting line to the next step */}
                <div className="flex items-center">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-accent font-display text-sm font-bold text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {i < workPage.process.length - 1 && (
                    <span aria-hidden="true" className="ml-4 hidden h-px flex-1 bg-paper/20 md:block" />
                  )}
                </div>
                <h3 className="mt-7 font-display text-xl font-bold tracking-[-0.02em] sm:text-[1.4rem]">{step.title}</h3>
                <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-paper/65">{step.description}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* ------------------------------ GALLERY ------------------------------ */}
      {gallery.length > 0 && (
        <section className="border-t border-line py-16 sm:py-20">
          <Container>
            <Reveal className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-text">
                  {workPage.galleryLabel}
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-bold leading-[1.05] tracking-[-0.035em]">
                  {workPage.galleryHeading}
                </h2>
              </div>
              <p className="text-sm text-muted">
                {String(gallery.length).padStart(2, "0")} screens · click to enlarge
              </p>
            </Reveal>
            <div className="mt-10 sm:mt-12">
              <CaseGallery images={gallery} />
            </div>
          </Container>
        </section>
      )}

      {/* ----------------------------- MORE WORK ----------------------------- */}
      <section className="border-t border-line py-16 sm:py-24">
        <Container>
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-text">{workPage.moreLabel}</p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-bold leading-[1.05] tracking-[-0.035em]">
                {workPage.moreHeading}
              </h2>
            </div>
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-ink"
            >
              <span className="border-b border-ink/30 pb-0.5 transition-colors group-hover:border-accent group-hover:text-accent-text">
                {workPage.backLabel}
              </span>
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <ul className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {moreWork.map((p, i) => (
              <Reveal key={p.slug} as="li" delay={i * 0.06}>
                <Link href={`/work/${p.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] border border-line bg-accent-soft">
                    <Image
                      src={p.cover.src}
                      alt={p.cover.alt}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      style={{ objectPosition: p.cover.position ?? "center" }}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                    <span className="absolute right-3 top-3 flex size-10 scale-75 items-center justify-center rounded-full bg-card text-ink opacity-0 shadow-sm transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-accent-text">
                    {primaryService(p)}
                  </p>
                  <p className="mt-1.5 font-display text-xl font-bold tracking-[-0.025em] transition-colors group-hover:text-accent-text">
                    {p.title}
                  </p>
                  <p className="mt-1 text-sm text-muted">{p.country} · {p.year}</p>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
      {/* ------------------------------ CHAT CTA ------------------------------
          Round photo + one question + two buttons, closing every case study. */}
      <section className="pb-4 pt-4 sm:pb-8">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-card border border-line bg-card shadow-[0_30px_60px_-30px_rgba(12,4,7,0.18)]">
              {/* Faint dot grid */}
              <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full text-ink opacity-[0.09]">
                <defs>
                  <pattern id="chat-dots" width="22" height="22" patternUnits="userSpaceOnUse">
                    <circle cx="1.5" cy="1.5" r="1.2" fill="currentColor" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#chat-dots)" />
              </svg>

              <div className="relative flex flex-col items-center gap-8 px-6 py-12 text-center sm:px-12 sm:py-16 md:flex-row md:gap-12 md:text-left lg:px-20 lg:py-20">
                <div className="relative size-40 shrink-0 overflow-hidden rounded-full border-[6px] border-card bg-accent-soft shadow-[0_18px_40px_-12px_rgba(12,4,7,0.3)] sm:size-48 lg:size-56">
                  <Image
                    src={workPage.chatCta.photo.src}
                    alt={workPage.chatCta.photo.alt}
                    fill
                    sizes="224px"
                    className="object-cover object-top pt-3"
                  />
                </div>

                <div className="min-w-0">
                  <h2 className="font-display text-[clamp(2.1rem,4.6vw,4rem)] font-bold leading-[1.02] tracking-[-0.045em] text-ink">
                    {workPage.chatCta.headingStart}{" "}
                    <span className="whitespace-nowrap text-accent">{workPage.chatCta.headingAccent}</span>
                  </h2>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                    {project.closing}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start">
                    <Button href="/contact" variant="ink" className="px-8 py-4 text-base">
                      {workPage.chatCta.primary}
                    </Button>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group inline-flex items-center gap-2 rounded-cta border border-line bg-card px-8 py-4 text-base font-semibold text-ink shadow-sm transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-ink"
                      >
                        {workPage.liveCta}
                        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    ) : (
                      <Button href="/work" variant="outline" className="px-8 py-4 text-base">
                        {workPage.chatCta.secondaryFallback}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
