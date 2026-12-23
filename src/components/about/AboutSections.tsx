import Image from "next/image";
import Link from "next/link";
import { aboutPage, marquee, services } from "@/content/site";
import { projects } from "@/content/projects";
import { Button, Container } from "@/components/ui";
import { ArrowUpRight } from "@/components/icons";
import Reveal from "@/components/Reveal";
import { toolLogos } from "@/components/ToolLogos";

/* All About page sections, top to bottom. Text lives in `aboutPage`
   (src/content/site.ts); nothing is typed in here. */

const h2 = "font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-semibold leading-[1.08] tracking-[-0.025em]";

/* 1. Hero — big greeting on the left, portrait with a solid colour block behind it */
export function AboutIntro() {
  const { hero } = aboutPage;
  const [before, after] = hero.line.split(hero.highlight);

  return (
    <section className="pb-20 pt-12 sm:pb-28 sm:pt-20">
      <Container className="grid items-center gap-12 md:grid-cols-[1.25fr_1fr] md:gap-16">
        <Reveal>
          <h1 className="font-display text-[clamp(2.8rem,7vw,5.4rem)] font-semibold leading-[1] tracking-[-0.035em]">
            {hero.greeting}
          </h1>
          <p className="mt-6 max-w-xl text-[clamp(1.25rem,2.2vw,1.65rem)] leading-[1.35] tracking-[-0.01em] text-ink">
            {before}
            <span className="relative whitespace-nowrap">
              <span className="relative z-10">{hero.highlight}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-[0.08em] h-[0.38em] rounded-[2px] bg-accent/30"
              />
            </span>
            {after}
          </p>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted">{hero.small}</p>
        </Reveal>

        <Reveal delay={0.1} className="relative mx-auto w-full max-w-[420px] pb-5 pr-5">
          {/* Solid block offset behind the photo */}
          <span aria-hidden="true" className="absolute bottom-0 right-0 h-[45%] w-[55%] rounded-btn bg-accent" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-btn shadow-card">
            <Image
              src={hero.portrait.src}
              alt={hero.portrait.alt}
              fill
              priority
              sizes="(min-width: 768px) 420px, 90vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* 2. Story — soft band, two-line heading, text in two columns with a drop cap */
export function StoryBand() {
  const { story } = aboutPage;
  return (
    <section className="bg-accent-soft py-20 sm:py-28">
      <Container>
        <Reveal>
          <h2 className={h2}>
            {story.heading.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="mt-12 gap-14 text-base leading-[1.75] text-ink/85 md:columns-2 [&>p+p]:mt-5">
            {story.paragraphs.map((p, i) => (
              <p
                key={i}
                className={`break-inside-avoid ${
                  i === 0
                    ? "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-[3.6rem] first-letter:font-semibold first-letter:leading-[0.8] first-letter:text-accent-text"
                    : ""
                }`}
              >
                {p}
              </p>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* 3. Three photos in a row — the middle one sits lower */
export function PhotoTrio() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <ul className="grid grid-cols-3 items-start gap-3 sm:gap-6">
          {aboutPage.photos.map((photo, i) => (
            <Reveal as="li" key={photo.src} delay={i * 0.08} className={i === 1 ? "mt-10 sm:mt-20" : ""}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-btn">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1280px) 400px, 33vw"
                  className="object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
                />
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* 4. Dark band — experience, four numbers, a photo and a strip of tool logos */
export function ExperienceBand() {
  const { experience: e } = aboutPage;
  /* Counted from the project files, so they stay true as projects are added */
  const countries = new Set(projects.map((p) => p.country)).size;
  const automation = projects.filter((p) => (p.services as string[]).includes("automation")).length;
  const stats = [
    { value: String(projects.length), ...e.statProjects },
    { value: String(countries), ...e.statCountries },
    e.statServices,
    { value: String(automation), ...e.statAutomation },
  ];

  return (
    <section className="bg-black py-20 text-paper sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <Reveal>
            <h2 className={`${h2} max-w-xl`}>{e.heading}</h2>
            <div className="mt-8 max-w-lg space-y-4 text-base leading-relaxed text-paper/75">
              {e.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <dl className="mt-10 grid grid-cols-2 border-t border-paper/20">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`border-b border-paper/20 py-6 ${i % 2 === 0 ? "border-r pr-5" : "pl-5 sm:pl-8"}`}
                >
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block font-display text-[clamp(1.6rem,3vw,2.2rem)] font-semibold leading-none tracking-[-0.02em]">
                      {s.value} <span className="text-[0.6em] font-medium text-paper/80">{s.label}</span>
                    </span>
                    <span className="mt-2 block text-sm text-paper/60">{s.note}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-btn">
              <Image src={e.image.src} alt={e.image.alt} fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
            </div>
          </Reveal>
        </div>

        {/* Tool logos, in one colour so the band stays calm */}
        <Reveal className="mt-16 border-t border-paper/15 pt-10 sm:mt-20">
          <p className="text-sm text-paper/55">{e.toolsLabel}</p>
          <ul className="mt-6 flex flex-wrap items-center gap-x-10 gap-y-6">
            {marquee.map((tool) => {
              const Icon = toolLogos[tool.logo][0].Icon;
              return (
                <li key={tool.name} className="flex items-center gap-2.5 text-paper/85">
                  <Icon className="size-6 grayscale [&_path]:fill-current" />
                  <span className="font-display text-lg font-semibold tracking-[-0.01em]">{tool.name}</span>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

/* 5. Outside work — photo on the left, a few personal lines on the right */
export function OutsideWork() {
  const { outside } = aboutPage;
  return (
    <section className="bg-accent-soft py-20 sm:py-28">
      <Container className="grid items-center gap-12 md:grid-cols-2 md:gap-20">
        <Reveal>
          <div className="relative aspect-[4/5] max-w-[460px] overflow-hidden rounded-btn shadow-card">
            <Image src={outside.image.src} alt={outside.image.alt} fill sizes="(min-width: 768px) 460px, 90vw" className="object-cover" />
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className={h2}>{outside.heading}</h2>
          <div className="mt-6 max-w-md space-y-4 text-base leading-relaxed text-ink/80">
            {outside.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* 6. Ways to work with me — one row per service, each linking to /services */
export function WaysToWork() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <h2 className={h2}>{aboutPage.ways.heading}</h2>
        </Reveal>
        <ul className="mt-12 border-t-2 border-ink">
          {services.map((s) => (
            <li key={s.slug} className="border-b border-line">
              <Link
                href={`/services#${s.slug}`}
                className="group grid gap-3 py-8 transition-colors duration-300 md:grid-cols-[1fr_1.2fr_auto] md:items-center md:gap-10"
              >
                <span>
                  <span className="block font-display text-[clamp(1.4rem,2.2vw,1.75rem)] font-semibold tracking-[-0.02em] text-accent-text">
                    {s.title}
                  </span>
                  <span className="mt-2 block max-w-sm text-[15px] leading-relaxed text-ink/80">{s.short}</span>
                </span>
                <span className="max-w-md text-[15px] leading-relaxed text-muted">{s.forWho}</span>
                <span className="flex size-11 items-center justify-center rounded-full border border-line text-accent-text transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* 7. Final call — dark band, centred */
export function AboutCta() {
  const { cta } = aboutPage;
  return (
    <section className="px-2.5 sm:px-4">
      <div className="rounded-[28px] bg-black py-24 text-center text-paper sm:rounded-card sm:py-32">
      <Container>
        <Reveal>
          <h2 className="mx-auto max-w-2xl font-display text-[clamp(2.4rem,5.6vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
            {cta.heading}
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-paper/75 sm:text-lg">{cta.sub}</p>
          <div className="mt-10">
            <Button href={cta.button.href}>{cta.button.label}</Button>
          </div>
        </Reveal>
      </Container>
      </div>
    </section>
  );
}
