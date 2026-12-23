import type { Project } from "./types";

const project: Project = {
  slug: "social-catalyst",
  title: "Social Catalyst",
  headline: "A custom-coded website with AI-made visuals for a B2B social media agency",
  client: "Social Catalyst",
  country: "Estonia",
  market: "Estonia, serving the UK, US, Europe and Pakistan",
  industry: "Marketing: social media and LinkedIn for B2B businesses",
  role: "Built the website from scratch; created graphics with Replicate",
  services: ["websites"],
  serviceLabel: "Website Development",
  stack: ["Next.js", "Claude Code", "Replicate", "Cal.com"],
  year: "2026",
  liveUrl: "https://withsocialcatalyst.com",
  summary:
    "A custom-coded website for Social Catalyst, a social media and LinkedIn agency for B2B businesses, with AI-made visuals.",
  problem:
    "B2B owners often don't see that being hard to find online costs them clients. The site had to make that visible quickly and lead to a free audit or a quote call.",
  solution:
    "I built the site in Next.js with Claude Code. The homepage uses illustrated interface mock-ups (a search result where the client ranks last, a post with six likes, an empty inbox) to show the problem, then a six-channel content plan, services, client results, a sample audit and an FAQ. Calls to action go to a Cal.com booking page. I created the site graphics with Replicate.",
  keyFeatures: [
    "Rotating headline: \"found first\" cycles through Google, LinkedIn and Instagram",
    "Problem mock-ups that show what a neglected profile looks like to buyers",
    "Sample audit card so visitors see what the free audit delivers",
    "Cal.com booking behind every \"Get a quote\" button",
    "Social share images generated per page, with SEO keywords and descriptions set",
  ],
  results: [
    "The site is live with services, packages, case studies and a booking flow, using graphics created with Replicate.",
  ],
  closing: "Social Catalyst's site doesn't tell owners they have a problem. It shows them.",
  cover: {
    src: "/images/work/covers/social-catalyst.jpg",
    alt: "Phone screen showing LinkedIn, Instagram, TikTok and YouTube apps",
  },
  brand: {
    color: "#2A1B3D",
    shot: "/images/work/social-catalyst-hero.jpg",
  },
  images: [
    {
      src: "/images/work/social-catalyst-hero.jpg",
      alt: "Social Catalyst homepage hero: Get more of the right people finding you on Instagram",
      width: 2232,
      height: 1228,
    },
    {
      src: "/images/work/social-catalyst-buyers.jpg",
      alt: "Problem section: your buyers already decided who to trust, with Google, Instagram and LinkedIn mock-ups",
      width: 2232,
      height: 1297,
    },
    {
      src: "/images/work/social-catalyst-channels.jpg",
      alt: "What we do section: six channels and a weekly content plan card",
      width: 2187,
      height: 1165,
      caption: "Six channels, one weekly plan",
    },
    {
      src: "/images/work/social-catalyst-founders.jpg",
      alt: "Case studies section with four founder cards and a headline number on each",
      width: 2184,
      height: 1186,
      caption: "Client case studies",
    },
    {
      src: "/images/work/social-catalyst-blog.jpg",
      alt: "Social Catalyst blog with guides on B2B social media and Google Business Profile",
      width: 2032,
      height: 1190,
      caption: "Blog for B2B owners",
    },
    {
      src: "/images/work/social-catalyst-about.jpg",
      alt: "About page: the problem we kept seeing, with a quote card and key numbers",
      width: 2224,
      height: 1185,
      caption: "About page, with key numbers",
    },
  ],
};

export default project;
