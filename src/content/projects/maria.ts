import type { Project } from "./types";

const project: Project = {
  slug: "maria",
  featured: true,
  title: "Maria",
  headline: "A portfolio site that puts a brand designer's work first and makes it easy to start a project",
  client: "Maria (Brand Identity Designer)",
  country: "Pakistan",
  market: "Pakistan",
  industry: "Design: logo, brand identity and packaging",
  role: "Designed and built the website from scratch",
  services: ["websites"],
  serviceLabel: "Website Development",
  stack: ["Next.js", "TypeScript", "Tailwind CSS", "Claude Code"],
  year: "2026",
  liveUrl: "https://maria-personal-website.vercel.app",
  summary:
    "A custom portfolio website for Maria, a brand identity designer, with nine case studies and a clear path from seeing the work to sending an enquiry.",
  problem:
    "A designer's work is the sales pitch. Nine brands, each with its own colours and personality, had to sit together on one site without competing, and every page had to lead a potential client towards getting in touch.",
  solution:
    "I designed and built the site in Next.js with Claude Code. The base is black, white and one blue, so the projects bring the colour. The homepage opens on a moving wall of real work, then leads into selected projects, services and Maria's story. Each of the nine projects has its own case study page, styled in that brand's own colour. A short enquiry form asks what the client needs and writes the email for them.",
  keyFeatures: [
    "Moving hero wall: real logos, packaging and signage on screen from the first second",
    "Nine case studies: one shared layout, each in the project's own brand colour",
    "Work filters: sort by logo, brand identity or packaging, with a link you can share",
    "Three-step enquiry form: about you, the project, the message",
    "Easy to update: each project is one content file, so adding new work doesn't mean redesigning a page",
  ],
  results: [
    "The site is live, with all nine projects published as full case studies.",
    "Every page ends with a clear way to start a project, so visitors never have to look for how to get in touch.",
  ],
  closing:
    "A good portfolio site knows when to step back. This one stays quiet, so Maria's work does the talking.",
  cover: {
    src: "/images/work/maria-hero.jpg",
    alt: "Maria's homepage: Brand identities built from the ground up, beside a wall of her projects",
  },
  brand: {
    color: "#1E35FF",
    shot: "/images/work/maria-hero.jpg",
  },
  hero: [
    {
      src: "/images/work/maria-hero.jpg",
      alt: "Maria's homepage hero: Brand identities built from the ground up, beside a wall of logo and packaging work",
      width: 2160,
      height: 1395,
    },
    {
      src: "/images/work/maria-work-page.jpg",
      alt: "Maria's work page: Selected work heading, project count and category filters",
      width: 2160,
      height: 1395,
    },
  ],
  images: [
    {
      src: "/images/work/maria-featured.jpg",
      alt: "Selected work section on the homepage featuring the Wrapster identity and packaging",
      width: 2160,
      height: 1305,
      caption: "Selected work on the homepage",
    },
    {
      src: "/images/work/maria-services-section.jpg",
      alt: "Services section with three cards: logo design, brand identity design and packaging design",
      width: 2160,
      height: 1560,
      caption: "Three services, each linked to related work",
    },
    {
      src: "/images/work/maria-case-study.jpg",
      alt: "MugLife case study page with a blue header and the café storefront design",
      width: 2160,
      height: 1950,
      caption: "A case study in the brand's own colour",
    },
    {
      src: "/images/work/maria-projects.jpg",
      alt: "Project grid showing Moraé, MugLife, Wrapster, Forge, ZEST and NeuroEdge",
      width: 2160,
      height: 1860,
      caption: "The project grid",
    },
    {
      src: "/images/work/maria-contact-form.jpg",
      alt: "Enquiry form in three steps: about you, the project, tell me more",
      width: 1104,
      height: 1808,
      caption: "The three-step enquiry form",
    },
  ],
};

export default project;
