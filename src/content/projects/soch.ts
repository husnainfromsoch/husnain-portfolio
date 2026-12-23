import type { Project } from "./types";

const project: Project = {
  slug: "soch",
  title: "Soch",
  headline: "A custom website plus the n8n systems that run an AI agency's leads, tasks and blog",
  client: "Soch",
  country: "Estonia",
  market: "Estonia (Tallinn), clients worldwide",
  industry: "AI automation consulting",
  role: "Built the website from scratch; created AI graphics; built n8n automations for leads, email, ClickUp and the blog",
  services: ["websites", "automation", "ai-visuals"],
  serviceLabel: "Website Development, Business Automation, AI Visuals & Content",
  stack: ["Next.js", "Claude Code", "n8n", "Replicate", "ClickUp", "GitHub"],
  year: "2026",
  liveUrl: "https://withsoch.com",
  summary:
    "A custom-coded website for Soch, a Tallinn AI automation agency, plus the n8n systems that handle its leads, team tasks and blog.",
  problem:
    "An automation agency has to show it practises what it sells. The site needed to explain several services and engagement types clearly, prove results with case studies, and keep publishing content without eating the team's time.",
  solution:
    "I built the website in Next.js with Claude Code: services, case studies, about, blog, contact and a free AI Ops Score audit. I created the site's AI visuals with Replicate, then built the automations behind it: lead generation, email automation, ClickUp task creation for internal and client-facing work, and a blog pipeline that writes each post, creates its visuals, applies SEO, pushes it to GitHub and publishes it live.",
  keyFeatures: [
    "Engagement comparison table: consulting vs implementation vs transformation, with timeline and investment",
    "Case study cards with challenge, solution and result on the homepage",
    "\"Ask AI about Soch\" buttons that open Claude, Gemini or Perplexity with a question about the company",
    "Self-publishing blog pipeline, in production since launch",
    "Client logo marquee and an FAQ answering cost, timing and ownership",
  ],
  results: [
    "The site is live with services, case studies and a blog that publishes through one automated n8n pipeline.",
    "Leads, email follow-up and internal team tasks run through n8n instead of by hand.",
  ],
  closing:
    "Soch is the clearest example of my full range: the website, the visuals, and the automation that keeps it running.",
  cover: {
    src: "/images/work/covers/soch-site.jpg",
    alt: "Soch homepage: AI automation partners for businesses that are ready to move faster",
    position: "left center",
  },
  brand: {
    color: "#F04E37",
    shot: "/images/work/soch-hero.jpg",
  },
  hero: [
    {
      src: "/images/work/soch-hero.jpg",
      alt: "Soch homepage hero with an animated map of tools feeding into AI",
      width: 2000,
      height: 1007,
    },
    {
      src: "/images/work/soch-services.jpg",
      alt: "Soch services section with an interactive AI agent diagram",
      width: 2000,
      height: 1519,
    },
  ],
  images: [
    {
      src: "/images/work/soch-blog-page.jpg",
      alt: "Soch blog with posts published through the automated n8n pipeline",
      width: 2400,
      height: 1675,
      caption: "Blog, published by the n8n pipeline",
    },
    {
      src: "/images/work/soch-ai-ops-score.jpg",
      alt: "Soch AI Ops Score: a free 12-question audit of how ready a business is for AI",
      width: 2000,
      height: 1458,
      caption: "Free AI Ops Score audit",
    },
    {
      src: "/images/work/soch-case-studies.jpg",
      alt: "Soch case studies page with result-led project cards",
      width: 2000,
      height: 1375,
      caption: "Case studies page",
    },
    {
      src: "/images/work/soch-comparison.jpg",
      alt: "Engagement comparison table: AI consulting vs implementation vs transformation",
      width: 2000,
      height: 2089,
      caption: "Engagement comparison table",
    },
    {
      src: "/images/work/soch-operating-system.jpg",
      alt: "The Soch Automation Operating System: audit, design, build and deploy",
      width: 2000,
      height: 1394,
      caption: "Soch Automation Operating System",
    },
  ],
  featured: true,
};

export default project;
