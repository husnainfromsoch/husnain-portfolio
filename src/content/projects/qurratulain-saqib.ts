import type { Project } from "./types";

const project: Project = {
  slug: "qurratulain-saqib",
  title: "Qurratulain Saqib",
  headline: "A Pakistani clothing brand's Shopify store, rebuilt to take mobile speed from 33 to 84",
  client: "Qurratulain Saqib",
  country: "Pakistan",
  market: "Pakistan",
  industry: "Fashion: kidswear, party frocks and women's formals",
  role: "Rebuilt the store from scratch, with speed and SEO as the priority",
  services: ["shopify"],
  serviceLabel: "Shopify Development",
  stack: ["Shopify", "Liquid", "PageSpeed Insights"],
  year: "2026",
  liveUrl: "https://qurratulainsaqib.com",
  summary:
    "A from-scratch Shopify rebuild for a clothing brand founded in 2002. In about a month, Google's mobile performance score went from 33 to 84 and the SEO score reached 100.",
  problem:
    "The clothes looked beautiful, but the store was slow. Google PageSpeed Insights scored it just 33 out of 100 for performance on mobile and 57 on desktop. For a fashion brand with hundreds of photo-heavy products, a slow phone experience means shoppers can leave before they see a single outfit.",
  solution:
    "I started with what was slowing the store down: I compressed the images, removed apps it didn't need, cleaned up the code and compressed the scripts. Then I rebuilt the store from scratch, with a clearer homepage: seasonal offers at the top, outfit videos, then the main collections, shopping by price and help on WhatsApp. I tested it in Google PageSpeed Insights before and after, so the improvement is measured, not guessed.",
  keyFeatures: [
    "Compressed images: outfit photos load faster, especially on phones",
    "Unnecessary apps removed: less extra code for every page to load",
    "Clean code, compressed scripts: lighter pages that respond sooner",
    "Store rebuilt from scratch: a fresh build instead of more patches on the old one",
    "Clearer homepage: outfit videos, main collections and shopping by price or occasion",
    "WhatsApp styling help: shoppers share their event and budget and ask for outfit ideas",
  ],
  results: [
    "Mobile performance went from 33 to 84, and desktop from 57 to 92, in Google PageSpeed Insights.",
    "The SEO score went from 77 to a full 100 on both mobile and desktop.",
    "Accessibility also improved, from 73 to 88 on mobile and from 75 to 80 on desktop.",
  ],
  stats: [
    { value: "33 → 84", label: "Mobile performance score" },
    { value: "57 → 92", label: "Desktop performance score" },
    { value: "77 → 100", label: "SEO score" },
  ],
  closing:
    "A beautiful store only sells if it opens quickly. This project shows what I can do for a store that already looks good but loads too slowly.",
  cover: {
    src: "/images/work/covers/qurratulain-saqib-site.jpg",
    alt: "Qurratulain Saqib homepage with the Winter Hues New Year Sale banner",
    position: "center top",
  },
  brand: {
    color: "#8F6436",
    shot: "/images/work/qurratulain-saqib-home.jpg",
  },
  hero: [
    {
      src: "/images/work/qurratulain-saqib-home.jpg",
      alt: "Qurratulain Saqib homepage with the Winter Hues New Year Sale banner",
      width: 1800,
      height: 1125,
    },
    {
      src: "/images/work/qurratulain-saqib-speed-mobile.jpg",
      alt: "Google PageSpeed Insights mobile reports: performance 33 before, 84 after",
      width: 2000,
      height: 928,
    },
  ],
  images: [
    {
      src: "/images/work/qurratulain-saqib-speed-desktop.jpg",
      alt: "Google PageSpeed Insights desktop reports: performance 57 before, 92 after",
      width: 2000,
      height: 928,
      caption: "Desktop speed, before and after",
    },
    {
      src: "/images/work/qurratulain-saqib-collections.jpg",
      alt: "Three main collections on the homepage: Winter Hues, Mah-e-Naqsh and Royal Collection",
      width: 1800,
      height: 1000,
      caption: "Main collections on the homepage",
    },
    {
      src: "/images/work/qurratulain-saqib-product.jpg",
      alt: "Peach Bows Blossom product page with age sizes, add to cart and WhatsApp ordering",
      width: 1800,
      height: 1125,
      caption: "Product page with sizes and WhatsApp ordering",
    },
    {
      src: "/images/work/qurratulain-saqib-mahgul.jpg",
      alt: "Mahgul product page with age sizes, size chart, saving, WhatsApp ordering and a free matching bag",
      width: 2000,
      height: 1188,
      caption: "Product page with free gift offer",
    },
    {
      src: "/images/work/qurratulain-saqib-craft.jpg",
      alt: "Crafted to be remembered: three arched photos showing fabric, embellishment and handmade finishing",
      width: 2000,
      height: 1024,
      caption: "Fabric and handwork close-ups",
    },
    {
      src: "/images/work/qurratulain-saqib-royal.jpg",
      alt: "The Royal Collection row with party frocks, sizes and sale prices",
      width: 1800,
      height: 820,
      caption: "The Royal Collection",
    },
    {
      src: "/images/work/qurratulain-saqib-styling.jpg",
      alt: "Free personal styling section with a WhatsApp chat preview",
      width: 1800,
      height: 813,
      caption: "Personal styling on WhatsApp",
    },
  ],
};

export default project;
