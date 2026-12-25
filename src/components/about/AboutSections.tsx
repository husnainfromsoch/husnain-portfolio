import Image from "next/image";
import Link from "next/link";
import { FaRegEnvelope, FaWhatsapp } from "react-icons/fa6";
import type { IconType } from "react-icons";
import { aboutPage, marquee, services, socials } from "@/content/site";
import { projects } from "@/content/projects";
import { Container } from "@/components/ui";
import { ArrowUpRight } from "@/components/icons";
import Reveal from "@/components/Reveal";
import { ClientHours, MyTime } from "@/components/about/WorldClock";
import { toolLogos } from "@/components/ToolLogos";

/* All About page sections, top to bottom. Text lives in `aboutPage`
   (src/content/site.ts); nothing is typed in here. */

const h2 = "font-serif text-[clamp(2rem,3.8vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.02em]";

/* 1. Hero — big greeting on the left, portrait with a solid colour block behind it */
export function AboutIntro() {
  const { hero } = aboutPage;
  const [before, after] = hero.line.split(hero.highlight);

  return (
    <section className="pb-20 pt-12 sm:pb-28 sm:pt-20">
      <Container className="grid items-end gap-12 md:grid-cols-[1.3fr_1fr] md:gap-16">
        <Reveal className="md:pb-10">
          <h1 className="font-serif text-[clamp(3.2rem,8.2vw,6.4rem)] font-bold leading-[0.95] tracking-[-0.035em]">
            {hero.greeting}
          </h1>
          <p className="mt-7 max-w-[38rem] text-pretty font-serif text-[clamp(1.45rem,2.6vw,2.15rem)] leading-[1.22] tracking-[-0.01em] text-ink">
            {before}
            <span className="relative">
              <span
                aria-hidden="true"
                className="absolute -inset-x-1 bottom-[0.02em] h-[0.48em] rounded-[3px] bg-accent/40"
              />
              <span className="relative">{hero.highlight}</span>
            </span>
            {after}
          </p>
          <p className="mt-9 max-w-lg text-base leading-relaxed text-muted">{hero.small}</p>
        </Reveal>

        <Reveal delay={0.1} className="relative ml-auto w-full max-w-[460px] pb-8 pr-6">
          {/* Solid block offset behind the photo */}
          <span aria-hidden="true" className="absolute bottom-0 right-0 h-[45%] w-[55%] rounded-btn bg-accent" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-btn shadow-card">
            <Image
              src={hero.portrait.src}
              alt={hero.portrait.alt}
              fill
              priority
              sizes="(min-width: 768px) 460px, 90vw"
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
                    ? "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-[3.8rem] first-letter:font-semibold first-letter:leading-[0.8] first-letter:text-accent-text"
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

/* 3. Photo, statement card, photo — the middle card sits lower */
export function PhotoTrio() {
  const [left, right] = aboutPage.photos;
  const { statement } = aboutPage;

  const photo = (p: typeof left, delay: number) => (
    <Reveal as="li" delay={delay}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-btn">
        <Image
          src={p.src}
          alt={p.alt}
          fill
          quality={90}
          sizes="(min-width: 1024px) 340px, 33vw"
          style={{ objectPosition: p.position }}
          className="object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
        />
      </div>
    </Reveal>
  );

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <ul className="mx-auto grid max-w-[1080px] items-start gap-4 sm:grid-cols-3 sm:gap-6">
          {photo(left, 0)}
          <Reveal as="li" delay={0.08} className="sm:mt-20">
            <figure className="flex aspect-[4/5] flex-col justify-between rounded-btn bg-accent p-6 text-on-accent sm:p-7">
              <span aria-hidden="true" className="font-serif text-6xl leading-none">
                &ldquo;
              </span>
              <blockquote className="text-balance font-serif text-[clamp(1.3rem,2vw,1.65rem)] font-semibold leading-[1.2] tracking-[-0.01em]">
                {statement.quote}
              </blockquote>
              <figcaption className="text-sm">
                <span className="block font-semibold">{statement.name}</span>
                <span className="opacity-75">{statement.role}</span>
              </figcaption>
            </figure>
          </Reveal>
          {photo(right, 0.16)}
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

/* 5. Who you'll be talking to — photo with my live time on its corner,
   then my clients' working hours and direct ways to message me */
const contactIcons: Record<string, IconType> = { whatsapp: FaWhatsapp, email: FaRegEnvelope };

export function OutsideWork() {
  const { outside } = aboutPage;
  const [lead, ...rest] = outside.paragraphs;

  return (
    <section className="bg-accent-soft py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <Reveal className="relative lg:min-h-full">
          <div className="relative aspect-[4/5] overflow-hidden rounded-btn shadow-card sm:aspect-[4/3] lg:aspect-auto lg:h-full">
            <Image
              src={outside.image.src}
              alt={outside.image.alt}
              fill
              quality={90}
              sizes="(min-width: 1024px) 720px, 100vw"
              className="object-cover object-[62%_center]"
            />
            <div className="absolute bottom-0 left-0 overflow-hidden rounded-tr-btn">
              <MyTime />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className={h2}>{outside.heading}</h2>
          <p className="mt-6 max-w-2xl text-pretty font-serif text-[clamp(1.25rem,1.9vw,1.5rem)] leading-[1.4] text-ink">
            {lead}
          </p>

          <div className="mt-8">
            <ClientHours />
          </div>

          <div className="mt-8 grid gap-5 text-base leading-relaxed text-ink/80 sm:grid-cols-2 sm:gap-8">
            {rest.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <ul className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {outside.contact.map((c, i) => {
              const Icon = contactIcons[c.icon];
              const href = socials.find((s) => s.icon === c.icon)?.href;
              return (
                <li key={c.icon}>
                  <a
                    href={href}
                    {...(href?.startsWith("http") && { target: "_blank", rel: "noreferrer noopener" })}
                    className={`flex items-center justify-center gap-2.5 rounded-cta border px-7 py-3.5 text-sm font-semibold transition-[background-color,border-color,color,transform] duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] ${
                      i === 0
                        ? "border-accent bg-accent text-on-accent hover:border-ink hover:bg-ink hover:text-paper"
                        : "border-ink/25 text-ink hover:border-ink hover:bg-card"
                    }`}
                  >
                    <Icon className="size-[18px]" aria-hidden="true" />
                    {c.label}
                  </a>
                </li>
              );
            })}
          </ul>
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
                  <span className="block font-serif text-[clamp(1.5rem,2.3vw,1.9rem)] font-semibold tracking-[-0.015em] text-accent-text">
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
