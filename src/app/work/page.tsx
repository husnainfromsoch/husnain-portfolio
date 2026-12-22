import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { workPage, site, services } from "@/content/site";
import { Container } from "@/components/ui";
import WorkHero from "@/components/work/WorkHero";
import WorkExplorer from "@/components/work/WorkExplorer";
import WorkTicker from "@/components/work/WorkTicker";

export const metadata: Metadata = {
  title: `Work — ${site.brandFull}`,
  description: workPage.sub,
};

export default function WorkPage() {
  /* Every number below is counted from the project files — nothing typed in by hand */
  const countries = new Set(projects.map((p) => p.country)).size;
  const servicesUsed = services.filter((s) =>
    projects.some((p) => (p.services as string[]).includes(s.slug)),
  ).length;
  const years = [...new Set(projects.map((p) => p.year))].sort();
  const yearLabel = years.length > 1 ? `${years[0]}—${years[years.length - 1]}` : years[0];

  return (
    <>
      <WorkHero
        projects={projects}
        yearLabel={yearLabel}
        stats={[
          { value: projects.length, label: workPage.statProjects },
          { value: countries, label: workPage.statCountries },
          { value: servicesUsed, label: workPage.statServices },
        ]}
      />

      <section className="pb-20 pt-10 sm:pb-28 sm:pt-14">
        <Container>
          <WorkExplorer projects={projects} />
        </Container>
      </section>

      <WorkTicker />
    </>
  );
}
