import { hero } from "@/content/site";
import { Button, Container } from "@/components/ui";
import Reveal from "@/components/Reveal";
import { LinesReveal } from "@/components/TextReveal";
import HeroMotion from "@/components/home/HeroMotion";
import Image from "next/image";
import type { ReactNode } from "react";

/* Where each small preview card floats over the portrait */
const previewPlacement = [
  "-left-6 bottom-8 w-[52%] rotate-[-7deg] sm:-left-14 lg:-left-24",
  "-right-3 top-[45%] w-[38%] rotate-[6deg] sm:-right-10",
];

/* Text that looks selected with a cursor: solid block plus the two handles */
function SelectedText({ children }: { children: ReactNode }) {
  return (
    <span className="relative mx-[0.12em] mb-[0.1em] mt-[0.16em] inline-block bg-accent px-[0.12em] pb-[0.16em] pt-[0.04em] text-on-accent">
      <span aria-hidden="true" className="absolute -left-[3px] top-0 h-full w-[3px] bg-ink" />
      <span aria-hidden="true" className="absolute -left-[7px] -top-[5px] size-[11px] rounded-full bg-ink" />
      <span aria-hidden="true" className="absolute -right-[3px] top-0 h-full w-[3px] bg-ink" />
      <span aria-hidden="true" className="absolute -bottom-[5px] -right-[7px] size-[11px] rounded-full bg-ink" />
      {children}
    </span>
  );
}

export default function Hero() {
  return (
    <section className="overflow-hidden pt-10 pb-20 sm:pt-16 sm:pb-28">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.95fr] lg:gap-12">
          {/* ---------------------------- Left: words --------------------------- */}
          <Reveal>
            <h1 className="font-display text-[clamp(2.7rem,6vw,5rem)] font-bold leading-[1.02] tracking-[-0.03em]">
              <LinesReveal
                lines={[
                  ...hero.headline,
                  <SelectedText key="highlight">{hero.highlight}</SelectedText>,
                ]}
              />
            </h1>

            <p className="mt-7 max-w-[34rem] text-base leading-relaxed text-ink/75 sm:text-lg">
              {hero.intro}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
              <Button href={hero.secondaryCta.href} variant="outline" arrow={false}>
                {hero.secondaryCta.label}
              </Button>
            </div>

            <p className="mt-4 text-sm text-muted">{hero.note}</p>

            <div className="mt-9 inline-flex items-center gap-4 rounded-btn border border-line bg-card/60 py-3 pl-3 pr-6">
              <div className="flex -space-x-3" aria-hidden="true">
                {hero.socialProof.thumbs.map((t) => (
                  <span
                    key={t.src}
                    className="relative size-11 overflow-hidden rounded-full border-[3px] border-paper bg-card"
                  >
                    <Image
                      src={t.src}
                      alt=""
                      fill
                      sizes="44px"
                      className="object-cover object-top"
                    />
                  </span>
                ))}
              </div>
              <div className="text-sm leading-tight">
                <p className="font-display text-base font-bold tracking-[-0.02em]">
                  {hero.socialProof.value} {hero.socialProof.label}
                </p>
                <p className="mt-1 text-ink/70">{hero.socialProof.rating}</p>
              </div>
            </div>
          </Reveal>

          {/* --------------------- Right: portrait + previews -------------------- */}
          <Reveal delay={0.15}>
            <HeroMotion previewPlacement={previewPlacement} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
