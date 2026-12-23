import type { Project } from "./types";

const project: Project = {
  slug: "with-umair",
  title: "With Umair",
  headline: "A GoHighLevel site that turns a LinkedIn coach's visitors into audit requests and booked calls",
  client: "Umair Shahzad (With Umair)",
  country: "Pakistan",
  market: "Pakistan, serving founders internationally",
  industry: "Coaching: LinkedIn personal branding for founders",
  role: "Built the website from scratch in GoHighLevel; created AI visuals",
  services: ["websites"],
  serviceLabel: "Website Development",
  stack: ["GoHighLevel", "AI image tools"],
  year: "2026",
  liveUrl: "https://withumair.com",
  summary:
    "A GoHighLevel website for a LinkedIn coach, built to collect free-audit requests and book strategy sessions.",
  problem:
    "The site has one job: get the right founder to submit their profile for an audit, and capture their details in the CRM so follow-up can happen.",
  solution:
    "I built the site as a single-page funnel in GoHighLevel: a headline aimed at founders, an audit request pop-up (name, LinkedIn URL, email, role, consent), a strategy session option, audience cards, a four-step \"what happens next\" section, testimonials and an about section. I created the visuals with AI.",
  keyFeatures: [
    "Audit request form with LinkedIn URL and consent checkbox, feeding GoHighLevel",
    "Two calls to action: free audit or free strategy session",
    "Audience cards for founders, senior leaders, consultants and executives",
    "Four-step process so visitors know exactly what happens after they submit",
  ],
  results: [
    "The funnel is live and collects audit requests directly into GoHighLevel.",
  ],
  closing:
    "With Umair shows a GoHighLevel build done properly: one page, one offer, every lead captured.",
  cover: {
    src: "/images/work/with-umair-home.jpg",
    alt: "With Umair website homepage built in GoHighLevel",
  },
  brand: {
    color: "#7B3FE4",
    shot: "/images/work/with-umair-home.jpg",
  },
  images: [
    {
      src: "/images/work/with-umair-home.jpg",
      alt: "With Umair LinkedIn coaching funnel built in GoHighLevel",
      width: 1456,
      height: 840,
    },
    {
      src: "/images/work/with-umair-form.jpg",
      alt: "With Umair LinkedIn audit results and strategy session section",
      width: 1456,
      height: 840,
    },
    {
      src: "/images/work/with-umair-steps.jpg",
      alt: "With Umair section showing the four steps from audit request to strategy call",
      width: 2216,
      height: 930,
      caption: "Four steps, so visitors know what happens next",
    },
    {
      src: "/images/work/with-umair-audit-form.jpg",
      alt: "With Umair free LinkedIn audit pop-up form asking for name, profile link, email and role",
      width: 2092,
      height: 1272,
      caption: "The audit request form, connected to GoHighLevel",
    },
    {
      src: "/images/work/with-umair-testimonials.jpg",
      alt: "With Umair client testimonials above the strategy session call to action",
      width: 2160,
      height: 1273,
      caption: "Client testimonials, then the booking button",
    },
    {
      src: "/images/work/with-umair-numbers.jpg",
      alt: "With Umair section with audience numbers above a row of photos",
      width: 2232,
      height: 1072,
      caption: "The numbers section",
    },
  ],
};

export default project;
