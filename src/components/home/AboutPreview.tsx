import Image from "next/image";
import { about } from "@/content/site";
import { Button, Container, Heading } from "@/components/ui";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/about/CountUp";

export default function AboutPreview() {
  return (
    <section className="bg-accent-soft py-24 sm:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1fr] lg:items-center lg:gap-20">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-paper">
              <Image
                src={about.photo.src}
                alt={about.photo.alt}
                fill
                sizes="(max-width: 1024px) 90vw, 540px"
                className="object-cover"
                style={{ objectPosition: about.photo.position }}
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Heading>{about.heading}</Heading>
            <div className="mt-7 max-w-xl space-y-5 text-base leading-relaxed text-ink/80 sm:text-lg">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-x-5 border-t border-ink/15 pt-8">
              {about.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-2 text-sm leading-snug text-muted">{stat.label}</dt>
                  <dd className="font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-none tabular-nums tracking-[-0.02em]">
                    <CountUp value={stat.value} />
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-10">
              <Button href={about.cta.href}>{about.cta.label}</Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
