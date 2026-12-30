import type { Project } from "./types";

const project: Project = {
  slug: "smart-make",
  title: "Smart Make.pk",
  headline: "A Shopify store that makes 129 everyday products easy to order with Cash on Delivery",
  client: "Smart Make.pk",
  country: "Pakistan",
  market: "Pakistan",
  industry: "General retail: kitchen, home, car, beauty and personal care",
  role: "Designed and built the Shopify store",
  services: ["shopify"],
  serviceLabel: "Shopify Development",
  stack: ["Shopify", "Liquid"],
  year: "2026",
  liveUrl: "https://smartmake.pk",
  summary:
    "A Shopify store for trending kitchen, home and personal care products, built around quick ordering, Cash on Delivery and WhatsApp support across Pakistan.",
  problem:
    "A store that sells everything from spice jars to phone holders can quickly feel like a random list. Shoppers in Pakistan also want to know three things before they order: can I pay on delivery, how long will it take, and what happens if it arrives damaged?",
  solution:
    "I built the store on Shopify with a bold homepage that opens on four shopping themes: kitchen, cleaning, health and personal care. Below that, shoppers can order a product straight from the homepage, watch short product videos and browse trending items. Cash on Delivery, 3 to 5 day delivery and easy replacement are repeated at every step, so the answers are there before the question comes up.",
  keyFeatures: [
    "Four-slide homepage hero: kitchen, cleaning, health and personal care each get their own message and button",
    "Order now on every product card: shoppers can start an order without opening the product page",
    "Clear product pages: price, saving, quantity and total sit together, next to an estimated delivery date",
    "Shoppable videos: short clips show products in use, each with its own Shop now button",
    "WhatsApp help: a chat button stays within reach for questions before ordering",
  ],
  results: [
    "The store is live with 129 products, and shoppers can filter them by availability and price.",
    "Payment, delivery and replacement questions are answered on the homepage, before a shopper has to ask.",
  ],
  stats: [
    { value: "129", label: "Products in the store" },
    { value: "4", label: "Shopping themes in the hero" },
    { value: "3", label: "Ways to order: direct, cart, WhatsApp" },
  ],
  closing:
    "Smart Make shows how I approach a large mixed catalogue: give it one clear look, keep ordering short, and remove the doubts that stop people from buying.",
  cover: {
    src: "/images/work/covers/smart-make-site.jpg",
    alt: "Smart Make.pk homepage hero: Kitchen hacks that save time, with glass spice jars on a kitchen counter",
    position: "left center",
  },
  brand: {
    color: "#F26B00",
    shot: "/images/work/smart-make-hero.jpg",
  },
  hero: [
    {
      src: "/images/work/smart-make-hero.jpg",
      alt: "Smart Make.pk homepage hero: Kitchen hacks that save time, with glass spice jars on a kitchen counter",
      width: 1800,
      height: 1125,
    },
    {
      src: "/images/work/smart-make-product.jpg",
      alt: "Smart Make.pk product page for a glass oil dispenser, with price, saving, Order now and WhatsApp buttons",
      width: 1800,
      height: 1050,
    },
  ],
  images: [
    {
      src: "/images/work/smart-make-catalogue.jpg",
      alt: "Smart Make.pk all products page with an orange banner, filters and product grid",
      width: 1800,
      height: 1050,
      caption: "Full catalogue with filters",
    },
    {
      src: "/images/work/smart-make-quick-order.jpg",
      alt: "Featured product on the Smart Make.pk homepage with photos, price, saving, Order now and Add to cart",
      width: 2000,
      height: 1013,
      caption: "Order straight from the homepage",
    },
    {
      src: "/images/work/smart-make-videos.jpg",
      alt: "Watch before you buy: a row of short product videos, each with a Shop now button",
      width: 2000,
      height: 1045,
      caption: "Shoppable product videos",
    },
    {
      src: "/images/work/smart-make-trending.jpg",
      alt: "Trending products grid on the Smart Make.pk homepage, with Add to cart and Order now on each card",
      width: 1800,
      height: 1125,
      caption: "Trending products with quick order",
    },
    {
      src: "/images/work/smart-make-faq.jpg",
      alt: "Smart Make.pk ordering questions, followed by a WhatsApp help banner",
      width: 1800,
      height: 1125,
      caption: "Ordering FAQ and WhatsApp help",
    },
  ],
};

export default project;
