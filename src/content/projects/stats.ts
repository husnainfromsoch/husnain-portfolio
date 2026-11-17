import type { Project } from "./types";

/* The 3 numbers shown on a Work card and in the case study hero.
   Uses the project's own `stats` when they exist (real results only);
   otherwise falls back to simple facts counted from the project file. */
export function projectStats(project: Project): { value: string; label: string }[] {
  if (project.stats && project.stats.length > 0) return project.stats.slice(0, 3);
  return [
    { value: `${project.services.length}`, label: project.services.length === 1 ? "Service" : "Services combined" },
    { value: `${project.keyFeatures.length}`, label: "Things built" },
    { value: `${project.stack.length}`, label: project.stack.length === 1 ? "Tool used" : "Tools used" },
  ];
}

/** First service in the label, for the single orange tag on a card */
export function primaryService(project: Project): string {
  return project.serviceLabel.split(",")[0].trim();
}
