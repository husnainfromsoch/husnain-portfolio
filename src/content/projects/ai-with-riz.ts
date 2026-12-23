import type { Project } from "./types";

const project: Project = {
  slug: "ai-with-riz",
  title: "AI with Riz",
  headline: "A personal brand site for an AI consultant, with a guides library that grows on its own",
  client: "Rizwan Mahmood (AI with Riz)",
  country: "Estonia",
  market: "Estonia (Tallinn), clients worldwide",
  industry: "Consulting: AI and operations advisory",
  role: "Built the website from scratch; built the n8n guide pipeline",
  services: ["websites", "automation"],
  serviceLabel: "Website Development, Business Automation",
  stack: ["Next.js", "Claude Code", "n8n"],
  year: "2026",
  liveUrl: "https://aiwithriz.com",
  summary:
    "A custom website for Rizwan Mahmood, an operator and AI consultant in Tallinn, with an n8n pipeline that creates guides and their visuals and publishes them automatically.",
  problem:
    "A personal brand built on expertise needs a steady stream of useful content. Writing, illustrating and publishing each guide by hand doesn't scale alongside client work.",
  solution:
    "I built the website in Next.js with Claude Code: services, case studies, writing, articles, guides and about, plus an audio intro, a career timeline and a reel carousel. I then built a guide pipeline in n8n that creates each guide, creates its visuals and publishes it to the site.",
  keyFeatures: [
    "Guides library, filterable by topic and by AI tool, with search",
    "Career timeline table showing results at each past company",
    "Reel carousel of short videos",
    "Booking link to a paid strategy call",
  ],
  results: [
    "The site is live, and its guides library grows automatically through the pipeline, with each new guide and its visuals created and published without manual work.",
  ],
  closing:
    "AI with Riz pairs a sharp personal site with a content engine that runs in the background.",
  cover: {
    src: "/images/work/covers/ai-with-riz-site.jpg",
    alt: "AI with Riz homepage: I help owners think clearly enough that automation works",
    position: "left center",
  },
  brand: {
    color: "#1E1B3A",
    shot: "/images/work/ai-with-riz-hero.jpg",
  },
  hero: [
    {
      src: "/images/work/ai-with-riz-hero.jpg",
      alt: "AI with Riz homepage hero with headline, services list, booking button and portrait",
      width: 2000,
      height: 1131,
    },
    {
      src: "/images/work/ai-with-riz-services.jpg",
      alt: "What I do: six services connected to a central Riz node",
      width: 1632,
      height: 1278,
    },
  ],
  images: [
    {
      src: "/images/work/ai-with-riz-numbers.jpg",
      alt: "By the numbers: career timeline table with results at each past company",
      width: 1843,
      height: 1120,
      caption: "Career timeline table",
    },
    {
      src: "/images/work/ai-with-riz-reels.jpg",
      alt: "Where systems meet personality: carousel of short video reels",
      width: 2000,
      height: 1097,
      caption: "Reel carousel",
    },
    {
      src: "/images/work/ai-with-riz-testimonials.jpg",
      alt: "Don't take my word for it: client testimonial slider with photos",
      width: 1929,
      height: 1126,
      caption: "Client testimonials slider",
    },
  ],
};

export default project;
