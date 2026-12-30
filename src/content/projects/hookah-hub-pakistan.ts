import type { Project } from "./types";

const project: Project = {
  slug: "hookah-hub-pakistan",
  title: "Hookah Hub Pakistan",
  headline: "A premium Shopify store for Pakistan's hookah buyers, with WhatsApp orders on autopilot",
  client: "Hookah Hub Pakistan",
  country: "Pakistan",
  market: "Pakistan",
  industry: "Specialty retail: hookahs, flavours and accessories",
  role: "Built the store from scratch and launched it; built the WhatsApp automation",
  services: ["shopify", "automation"],
  serviceLabel: "Shopify Development, Business Automation",
  stack: ["Shopify", "Liquid", "n8n", "WhatsApp"],
  year: "2026",
  liveUrl: "https://hookahubpakistan.com",
  summary:
    "A full Shopify store for one of Pakistan's online hookah retailers, with an n8n workflow that answers customers and confirms orders on WhatsApp.",
  cardSummary:
    "A full Shopify store for hookah buyers, with an n8n workflow that confirms orders on WhatsApp.",
  problem:
    "A catalogue that runs from a budget accessory to a premium hookah has to stay easy to browse. And in Pakistan, much of the buying conversation happens on WhatsApp, which takes staff time on every order.",
  solution:
    "I built the store from scratch on Shopify and set up the catalogue structure: seven categories in the main menu, with hookahs split into Premium, Exclusive and Budget Friendly. I then built an n8n workflow connected to WhatsApp that handles customer questions and confirms orders automatically.",
  keyFeatures: [
    "Category-first menu: buyers jump straight to hookahs, bowls, coals, devices, accessories or flavours",
    "Collection carousels on the homepage: every category is browsable without leaving the page",
    "Customer video reviews build trust for high-priced items",
    "Age verification gate before browsing",
    "WhatsApp automation: questions and order confirmations are handled by an n8n workflow",
  ],
  results: [
    "The store is live with a full catalogue across seven categories.",
    "Customer questions and order confirmations on WhatsApp now run through an automated workflow instead of a person typing each reply.",
  ],
  stats: [
    { value: "7", label: "Product categories in the menu" },
    { value: "3", label: "Hookah price ranges" },
    { value: "2", label: "Services combined" },
  ],
  closing:
    "Hookah Hub shows what I like to build most: a store that sells, and a system behind it that saves the team time on every order.",
  cover: {
    src: "/images/work/covers/hookah-hub-pakistan-hero.jpg",
    alt: "Hookah Hub Pakistan homepage hero with a featured premium hookah and gold call-to-action",
    position: "88% center",
  },
  brand: {
    color: "#B8902F",
    shot: "/images/work/hookah-hub-pakistan-showcase.jpg",
  },
  hero: [
    {
      src: "/images/work/hookah-hub-pakistan-showcase.jpg",
      alt: "Hookah Hub Pakistan homepage hero with a featured premium hookah and gold call-to-action",
      width: 2000,
      height: 1165,
    },
    {
      src: "/images/work/hookah-hub-pakistan-product-page.jpg",
      alt: "Hookah Hub Pakistan product page with colour options, add to cart and buy now",
      width: 1800,
      height: 1185,
    },
  ],
  images: [
    {
      src: "/images/work/hookah-hub-pakistan-collection.jpg",
      alt: "Premium hookahs collection grid on the Hookah Hub Pakistan homepage, under a trust bar",
      width: 1800,
      height: 1047,
      caption: "Homepage collection with trust bar",
    },
    {
      src: "/images/work/hookah-hub-pakistan-reviews.jpg",
      alt: "Customer reviews section with verified buyer cards from cities across Pakistan",
      width: 1800,
      height: 919,
      caption: "Customer reviews",
    },
    {
      src: "/images/work/hookah-hub-pakistan-social-feed.jpg",
      alt: "Customer video feed section showing real hookah setups from the community",
      width: 1800,
      height: 1049,
      caption: "Customer video feed",
    },
  ],
  featured: true,
};

export default project;
