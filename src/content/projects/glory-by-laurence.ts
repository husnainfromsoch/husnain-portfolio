import type { Project } from "./types";

const project: Project = {
  slug: "glory-by-laurence",
  title: "GLORY by Laurence",
  headline: "A Swedish Shopify store that sells at-home beauty devices through results and how-to videos",
  client: "GLORY by Laurence",
  country: "Sweden",
  market: "Sweden",
  industry: "Beauty: at-home beauty and wellness devices",
  role: "Built the store from scratch and launched it",
  services: ["shopify"],
  serviceLabel: "Shopify Development",
  stack: ["Shopify", "Liquid"],
  year: "2026",
  liveUrl: "https://glorybylaurence.se",
  summary:
    "A Swedish-language Shopify store for at-home beauty devices, built around results, simple how-to videos and clear answers.",
  cardSummary:
    "A Swedish Shopify store for at-home beauty devices, built around results and how-to videos.",
  problem:
    "Beauty devices are bought on trust. Shoppers want to see results, know how hard the device is to use, and get answers before paying, in Swedish.",
  solution:
    "I built the store on Shopify with a hero carousel for the hero products, a product grid filtered by category, before-and-after result cards, a three-step video guide from unboxing to first use, customer reviews and an FAQ covering results, charging, returns and delivery.",
  keyFeatures: [
    "Category filter tabs: foot, body, face, hair and other, without leaving the homepage",
    "Before-and-after cards, each tied to a product and a number of days of use",
    "Three-step video guide: unbox, charge, start, to show the device is easy to use",
    "FAQ with product-picker answer: tells shoppers which device suits their goal",
    "Swedish and English toggle, Klarna among payment options",
  ],
  results: [
    "The store is live in Swedish and English, with the hero products, results, how-to videos and FAQ all on one page.",
  ],
  closing:
    "GLORY shows how a small beauty brand can earn trust online: show the result, show how easy it is, and answer the questions before they're asked.",
  cover: {
    src: "/images/work/covers/glory-by-laurence-site.jpg",
    alt: "GLORY by Laurence homepage hero: Lyft huden. Känn skillnaden.",
    position: "left center",
  },
  brand: {
    color: "#E4572E",
    shot: "/images/work/glory-by-laurence-hero.jpg",
  },
  hero: [
    {
      src: "/images/work/glory-by-laurence-hero.jpg",
      alt: "GLORY by Laurence homepage hero with the body massager, trust bar and key numbers",
      width: 2000,
      height: 1519,
    },
    {
      src: "/images/work/glory-by-laurence-product.jpg",
      alt: "Facial Massager Lifting product page with variants, add to cart and Shop Pay",
      width: 2000,
      height: 1389,
    },
  ],
  images: [
    {
      src: "/images/work/glory-by-laurence-before-after.jpg",
      alt: "Before and after section with customer results for each device",
      width: 2400,
      height: 1218,
      caption: "Before & after results",
    },
    {
      src: "/images/work/glory-by-laurence-routine.jpg",
      alt: "From box to routine in three steps, with short how-to videos",
      width: 2000,
      height: 1646,
      caption: "How-to videos in three steps",
    },
    {
      src: "/images/work/glory-by-laurence-reviews.jpg",
      alt: "Customer reviews from buyers across Sweden with ratings",
      width: 2000,
      height: 1181,
      caption: "Customer reviews",
    },
    {
      src: "/images/work/glory-by-laurence-faq.jpg",
      alt: "FAQ answering results timing, charging, returns and delivery",
      width: 2000,
      height: 1150,
      caption: "FAQ with clear answers",
    },
    {
      src: "/images/work/glory-by-laurence-shop.jpg",
      alt: "Featured products grid with category filters",
      width: 2000,
      height: 3181,
      caption: "Product grid with category filters",
    },
  ],
  featured: true,
};

export default project;
