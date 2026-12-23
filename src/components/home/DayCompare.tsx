import { dayCompare } from "@/content/site";
import { Button, Container, Heading } from "@/components/ui";
import { Check } from "@/components/icons";
import AutomationFlow from "@/components/home/AutomationFlow";
import Reveal from "@/components/Reveal";

const columns = "lg:grid-cols-[1fr_1fr_1.1fr]";

/** The same day shown twice, by hand and automated, then the first row
    of it running as a live workflow. */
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

        <div className="mt-12 sm:mt-16">
          {/* Column names, desktop only. On phones each cell carries its own label. */}
          <div aria-hidden="true" className={`hidden pb-4 text-sm font-semibold lg:grid ${columns}`}>
            <span />
            <span className="px-7 text-muted">{beforeLabel}</span>
            <span className="px-7 text-accent-text">{afterLabel}</span>
          </div>

          <ul className="flex flex-col gap-4 lg:gap-3">
            {rows.map((row) => (
              <Reveal
                as="li"
                key={row.time}
                className={`grid overflow-hidden rounded-[24px] border border-ink/10 bg-paper ${columns}`}
              >
                <div className="px-6 pb-3 pt-6 lg:px-7 lg:py-7">
                  <p className="text-sm font-semibold tabular-nums text-accent-text">{row.time}</p>
                  <h3 className="mt-1 text-xl font-semibold leading-snug tracking-[-0.01em]">
                    {row.event}
                  </h3>
                </div>

                <div className="px-6 pb-6 pt-1 lg:px-7 lg:py-7">
                  <p className="text-sm font-semibold text-muted lg:sr-only">{beforeLabel}</p>
                  <p className="text-base leading-relaxed text-muted">{row.before}</p>
                </div>

                <div className="flex gap-4 bg-card px-6 py-6 lg:px-7 lg:py-7">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent"
                  >
                    <Check className="size-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-accent-text lg:sr-only">{afterLabel}</p>
                    <p className="text-base font-medium leading-relaxed">{row.after}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* ------------------ The 09:10 row as a real workflow ------------------ */}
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
