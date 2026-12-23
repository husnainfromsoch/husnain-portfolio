import { dayCompare } from "@/content/site";
import { Button, Container, Heading } from "@/components/ui";
import { Check } from "@/components/icons";
import AutomationFlow from "@/components/home/AutomationFlow";
import Reveal from "@/components/Reveal";

const columns = "md:grid-cols-[1fr_190px_1fr] lg:grid-cols-[1fr_280px_1fr]";
/* Hairline above each row inside the two cards (tablet and up) */
const divider =
  "md:relative md:before:absolute md:before:inset-x-6 md:before:top-0 md:before:h-px lg:before:inset-x-10";

/** The same day shown twice: a light card (by hand) and a dark card (built)
    with the clock running between them. Then the first row as a live workflow. */
export default function DayCompare() {
  const { rows, flow, beforeLabel, afterLabel } = dayCompare;

  return (
    <section className="bg-accent-soft py-24 sm:py-32">
      <Container>
        <Reveal>
          <Heading>{dayCompare.heading}</Heading>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {dayCompare.sub}
          </p>
        </Reveal>

        <div className="relative mt-12 sm:mt-16">
          {/* The two days as two full-height cards, behind the rows (tablet and up) */}
          <div aria-hidden="true" className={`absolute inset-0 hidden md:grid ${columns}`}>
            <span className="rounded-[28px] border border-ink/10 bg-paper lg:rounded-card" />
            <span className="relative">
              <span className="absolute bottom-16 left-1/2 top-16 w-px bg-ink/20" />
            </span>
            <span className="rounded-[28px] bg-black lg:rounded-card" />
          </div>

          {/* Card titles. On phones each cell carries its own label instead. */}
          <div
            aria-hidden="true"
            className={`relative hidden items-center font-display text-2xl font-semibold tracking-[-0.01em] md:grid lg:text-3xl ${columns}`}
          >
            <span className="px-6 pb-4 pt-8 text-muted lg:px-10 lg:pt-10">{beforeLabel}</span>
            <span />
            <span className="px-6 pb-4 pt-8 text-paper lg:px-10 lg:pt-10">{afterLabel}</span>
          </div>

          <ol className="relative flex flex-col gap-12 md:gap-0 md:pb-4">
            {rows.map((row) => (
              <Reveal as="li" key={row.time} className={`grid ${columns}`}>
                <div className="pb-5 md:order-2 md:self-center md:px-4 md:py-5 md:text-center">
                  {/* The solid background breaks the line running behind it */}
                  <div className="bg-accent-soft md:py-3">
                    <p className="font-display text-3xl font-semibold leading-none tabular-nums text-accent-text lg:text-4xl">
                      {row.time}
                    </p>
                    <h3 className="mt-2 text-balance text-lg font-semibold leading-snug tracking-[-0.01em]">
                      {row.event}
                    </h3>
                  </div>
                </div>

                <div className={`rounded-t-[24px] border border-b-0 border-ink/10 bg-paper p-6 md:order-1 md:flex md:items-center md:rounded-none md:border-0 md:bg-transparent md:py-7 lg:px-10 ${divider} md:before:bg-ink/10`}>
                  <p className="mb-1 text-sm font-semibold text-muted md:sr-only">{beforeLabel}</p>
                  <p className="text-balance text-base leading-relaxed text-muted">{row.before}</p>
                </div>

                <div className={`rounded-b-[24px] bg-black p-6 text-paper md:order-3 md:flex md:items-center md:rounded-none md:bg-transparent md:py-7 lg:px-10 ${divider} md:before:bg-paper/15`}>
                  {/* Arrives a beat after the "by hand" side */}
                  <Reveal delay={0.25} className="flex gap-4">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent"
                    >
                      <Check className="size-4" />
                    </span>
                    <div>
                      <p className="mb-1 text-sm font-semibold text-accent md:sr-only">{afterLabel}</p>
                      <p className="text-balance text-base font-medium leading-relaxed">{row.after}</p>
                    </div>
                  </Reveal>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* ------------------ The 02:14 row as a real workflow ------------------ */}
        <div className="mt-16 grid items-center gap-10 sm:mt-24 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <Reveal>
            <div className="aspect-[3/2] overflow-hidden rounded-[24px] bg-black sm:rounded-card">
              <AutomationFlow />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold leading-[1.15] tracking-[-0.02em]">
              {flow.heading}
            </h3>
            <p className="mt-5 text-base leading-relaxed text-ink/80 sm:text-lg">{flow.text}</p>
            <div className="mt-8">
              <Button href={flow.cta.href} variant="ink">
                {flow.cta.label}
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
