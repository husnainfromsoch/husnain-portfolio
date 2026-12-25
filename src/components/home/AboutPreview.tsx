import Image from "next/image";
import Link from "next/link";
import { about, services } from "@/content/site";
import { projects } from "@/content/projects";
import { Button, Container } from "@/components/ui";
import { ArrowUpRight } from "@/components/icons";
import { WordsReveal } from "@/components/TextReveal";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/about/CountUp";

type Stat = { value: number; label: string; note: string; href?: string };

/* Counted from the content files, so the numbers stay true as projects are added */
const countries = [...new Set(projects.map((p) => p.country))];
const stats: Stat[] = [
  { value: projects.length, ...about.stats.projects },
  { value: countries.length, ...about.stats.countries, note: countries.join(", ") },
  { value: services.length, ...about.stats.services },
];

/** One line of the dark panel: big number, what it counts, and the detail behind it */
function StatRow({ stat }: { stat: Stat }) {
  const row = "grid flex-1 grid-cols-[4.25rem_1fr_auto] items-center gap-x-3 px-6 py-6 sm:px-8";
  const content = (
    <>
      <span className="font-display text-[3.25rem] font-semibold leading-none tabular-nums tracking-[-0.03em]">
        <CountUp value={String(stat.value)} />
      </span>
      <span>
        <span className="block text-base font-semibold leading-snug">{stat.label}</span>
        <span className="mt-1 block text-sm leading-snug text-paper/70">{stat.note}</span>
      </span>
      {stat.href && (
        <ArrowUpRight className="size-5 text-paper/60 transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
      )}
    </>
  );

  return (
    <li className="flex flex-1 border-t border-paper/15 first:border-t-0">
      {stat.href ? (
        <Link
          href={stat.href}
          className={`group transition-colors duration-300 hover:bg-paper/5 focus-visible:-outline-offset-4 ${row}`}
        >
          {content}
        </Link>
      ) : (
        <div className={row}>{content}</div>
      )}
    </li>
  );
}

export default function AboutPreview() {
  const [before, now] = about.heading;
  const [story, promise] = about.paragraphs;

  return (
    <section className="bg-accent-soft py-24 sm:py-32">
      <Container>
        {/* Heading and story */}
        <h2 className="text-balance font-display text-[clamp(2.5rem,6.6vw,5.25rem)] font-bold leading-[1.02] tracking-[-0.03em]">
          <span className="block text-ink/60">
            <WordsReveal text={before} />
          </span>
          <span className="relative isolate mt-1 inline-block sm:mt-2">
            {/* Solid marker stroke behind the words, same as the About page hero */}
            <span
              aria-hidden="true"
              className="absolute -inset-x-1 bottom-[0.06em] -z-10 h-[0.4em] rounded-small bg-accent/45 sm:-inset-x-2"
            />
            <WordsReveal text={now} delay={0.35} />
          </span>
        </h2>
        <Reveal>
          <p className="mt-7 max-w-[54rem] text-pretty text-lg leading-relaxed text-ink sm:mt-9 sm:text-[22px] sm:leading-[1.6]">
            {story}
          </p>
        </Reveal>

        {/* Photo and numbers, joined as one block */}
        <Reveal delay={0.05} className="mt-12 sm:mt-14">
          <div className="grid overflow-hidden rounded-card shadow-card xl:grid-cols-[2fr_1fr]">
            <div className="relative aspect-[1376/768] w-full">
              <Image
                src={about.photo.src}
                alt={about.photo.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 812px"
                quality={90}
                className="object-cover"
              />
            </div>
            <ul className="flex flex-col bg-black text-paper">
              {stats.map((stat) => (
                <StatRow key={stat.label} stat={stat} />
              ))}
            </ul>
          </div>
        </Reveal>

        {/* What that means for the client */}
        <Reveal className="mt-10 flex flex-col items-start gap-8 sm:mt-12 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <p className="max-w-3xl text-pretty font-serif text-[clamp(1.25rem,1.9vw,1.5rem)] leading-[1.4]">
            {promise}
          </p>
          <Button href={about.cta.href} className="shrink-0">
            {about.cta.label}
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
