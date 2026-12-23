import BrandThumb from "@/components/work/BrandThumb";
import Link from "next/link";
import { featuredProjects, type Project } from "@/content/projects";
import { workSection } from "@/content/site";
import { Button, Container, Heading } from "@/components/ui";
import { ArrowUpRight } from "@/components/icons";
import Reveal from "@/components/Reveal";

function ProjectCard({ project, lead = false }: { project: Project; lead?: boolean }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className={`group block ${lead ? "lg:grid lg:grid-cols-[1.55fr_1fr] lg:items-center lg:gap-14" : ""}`}
    >
      <div
        className={`relative overflow-hidden rounded-card bg-accent-soft ${
          lead ? "aspect-[4/3] lg:aspect-[16/11]" : "aspect-[4/3]"
        }`}
      >
        <BrandThumb
          project={project}
          sizes={lead ? "(max-width: 1024px) 100vw, 760px" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"}
        />
        <span className="absolute right-5 top-5 flex size-12 items-center justify-center rounded-full bg-card text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          <ArrowUpRight className="size-5" />
        </span>
      </div>

      <div className={lead ? "mt-6 lg:mt-0" : "mt-5"}>
        <h3
          className={`font-semibold tracking-[-0.02em] transition-colors group-hover:text-accent-text ${
            lead ? "text-[clamp(1.6rem,3vw,2.5rem)] leading-tight" : "text-xl sm:text-2xl"
          }`}
        >
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-accent-text">
          {project.serviceLabel} · {project.country}
        </p>
        <p
          className={`mt-3 leading-relaxed text-muted ${lead ? "text-base sm:text-lg" : "text-base"}`}
        >
          {project.summary}
        </p>
      </div>
    </Link>
  );
}

/** One big project, then three smaller ones. Pick the big one with
    `workSection.lead` in src/content/site.ts. */
export default function FeaturedWork() {
  const lead = featuredProjects.find((p) => p.slug === workSection.lead) ?? featuredProjects[0];
  const rest = featuredProjects.filter((p) => p !== lead).slice(0, 3);

  return (
    <section className="border-b border-line py-24 sm:py-32">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Heading className="max-w-3xl">{workSection.heading}</Heading>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {workSection.sub}
              </p>
            </div>
            <Button href={workSection.cta.href} variant="outline" className="shrink-0 self-start lg:self-auto">
              {workSection.cta.label}
            </Button>
          </div>
        </Reveal>

        <Reveal className="mt-14">
          <ProjectCard project={lead} lead />
        </Reveal>

        <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {rest.map((project, i) => (
            <Reveal
              as="li"
              key={project.slug}
              delay={i * 0.08}
              className={i === 2 ? "sm:max-lg:hidden" : undefined}
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
