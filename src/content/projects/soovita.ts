import type { Project } from "./types";

const project: Project = {
  slug: "soovita",
  title: "Soovita",
  headline: "A website and content engine for a Tallinn agency that markets restaurants and lounges",
  client: "Soovita",
  country: "Estonia",
  market: "Estonia (Tallinn)",
  industry: "Marketing for restaurants, cafés and shisha lounges",
  role: "Built the website from scratch; created AI visuals; created posts and content and posted on social media",
  services: ["websites", "ai-visuals", "social"],
  serviceLabel: "Website Development, AI Visuals & Content, Social Media Management",
  stack: ["Next.js", "Claude Code", "AI image tools"],
  year: "2026",
  liveUrl: "https://soovita.com",
  summary:
    "A custom website for Soovita, which runs Instagram, Google and delivery-app listings for venues in Tallinn, plus the AI visuals and social content behind it.",
  problem:
    "Venue owners are busy and sceptical of agencies. The site had to speak their language (empty tables, unanswered reviews, blurry delivery photos) and show packages upfront.",
  solution:
    "I built the site in Next.js with Claude Code: a hero with a free venue audit, the six channels Soovita runs, three problem cards, services, packages, a four-step process and an FAQ. I created the site visuals with AI and produced and published Soovita's own social posts.",
  keyFeatures: [
    "Channel strip with Instagram, Google, Facebook, TikTok, Wolt and Bolt Food",
    "Problem cards written from the owner's side (\"it's 7pm on a Tuesday and half the tables are empty\")",
    "Package pricing shown clearly on the homepage",
    "Four-step process and plain-language FAQ",
  ],
  results: [
    "The site is live with full services and packages, supported by AI visuals and an active social feed.",
  ],
  closing:
    "Soovita got its website, its visuals and its social feed from one builder, which kept the brand consistent everywhere.",
  cover: {
    src: "/images/work/covers/soovita-site.jpg",
    alt: "Soovita homepage hero: Get more people through your door",
  },
  brand: {
    color: "#F6D9CC",
    shot: "/images/work/soovita-hero.jpg",
  },
  hero: [
    {
      src: "/images/work/soovita-hero.jpg",
      alt: "Soovita homepage hero with a live weekly content dashboard and channel list",
      width: 2000,
      height: 1597,
    },
    {
      src: "/images/work/soovita-plans.jpg",
      alt: "Packages page with Essentials, Starter and Growth monthly plans",
      width: 2000,
      height: 1389,
    },
  ],
  images: [
    {
      src: "/images/work/soovita-about.jpg",
      alt: "Soovita about page: built only for restaurants and cafes like yours",
      width: 2000,
      height: 1173,
      caption: "About page",
    },
    {
      src: "/images/work/soovita-problem.jpg",
      alt: "Problem section: your customers already picked where to eat",
      width: 2000,
      height: 1296,
      caption: "The problem, in the venue's words",
    },
    {
      src: "/images/work/soovita-services.jpg",
      alt: "Services grid: social media, Google, reviews, AI content, delivery apps and more",
      width: 2000,
      height: 1431,
      caption: "Services overview",
    },
    {
      src: "/images/work/soovita-blog.jpg",
      alt: "Soovita blog with guides for restaurant and cafe marketing in Tallinn",
      width: 1651,
      height: 1131,
      caption: "Blog for venue owners",
    },
    {
      src: "/images/work/soovita-steps.jpg",
      alt: "Four-step process from audit to orders, with key numbers",
      width: 2000,
      height: 1667,
      caption: "Four steps, with key numbers",
    },
  ],
};

export default project;
