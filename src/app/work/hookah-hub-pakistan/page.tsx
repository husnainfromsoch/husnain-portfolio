import type { Metadata } from "next";
import project from "@/content/projects/hookah-hub-pakistan";
import nextProject from "@/content/projects/qurratulain-saqib";
import CaseStudyLayout from "@/components/work/CaseStudyLayout";

export const metadata: Metadata = {
  title: project.title,
  description: project.summary,
};

export default function Page() {
  return <CaseStudyLayout project={project} next={nextProject} />;
}
