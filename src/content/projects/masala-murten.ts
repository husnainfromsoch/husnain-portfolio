import type { Project } from "./types";

const project: Project = {
  slug: "masala-murten",
  title: "Masala Indian Cuisine",
  headline: "Getting hungry guests from the homepage to the menu and a booked table",
  client: "Masala Indian Cuisine",
  country: "Switzerland",
  market: "Switzerland (Murten)",
  industry: "Restaurant",
  role: "Built the website from scratch",
  services: ["websites"],
  serviceLabel: "Website Development",
  stack: ["WordPress", "Elementor"],
  year: "2026",
  liveUrl: "https://masalamurten.ch",
  summary:
    "A WordPress site for an Indian restaurant in Murten's old town, built to get guests to the menu and to book a table.",
  problem:
    "Restaurant visitors want four things fast: the menu, the opening hours, where it is, and how to book.",
  solution:
    "I built the site in WordPress with Elementor: a homepage with a reservation button and menu link, an about section, specialties, \"why choose us\", a chef section, an ambiance section with the restaurant's own photos, and guest quotes. Dedicated pages cover the menu, opening hours, reservations and contact, and a pop-up promotes a takeaway offer.",
  keyFeatures: [
    "Reserve and menu buttons in the hero",
    "Click-to-call phone number in the header",
    "Real restaurant photography instead of stock images",
    "Takeaway discount pop-up",
  ],
  results: [
    "The restaurant has a live website with menu, hours, reservations and contact all one click away.",
  ],
  closing:
    "For a restaurant, a website doesn't need to be clever. It needs to get guests to the menu and the booking page fast. This one does.",
  cover: {
    src: "/images/work/covers/masala-murten-site.jpg",
    alt: "Masala Indian Cuisine homepage: Taste the Authentic Spices",
  },
  brand: {
    color: "#3A2416",
    shot: "/images/work/masala-murten-hero.jpg",
  },
  hero: [
    {
      src: "/images/work/masala-murten-hero.jpg",
      alt: "Masala Indian Cuisine homepage hero with Reserve Your Table button and About Us section",
      width: 2000,
      height: 1148,
    },
    {
      src: "/images/work/masala-murten-specialties.jpg",
      alt: "Our Specialties dish cards and Why Choose Us section",
      width: 1668,
      height: 1299,
    },
  ],
  images: [
    {
      src: "/images/work/masala-murten-reservation.jpg",
      alt: "Reservation page with a table booking form",
      width: 1846,
      height: 1293,
      caption: "Table reservation form",
    },
    {
      src: "/images/work/masala-murten-menu-page.jpg",
      alt: "Menu page with bilingual German and French dishes and prices",
      width: 1515,
      height: 1300,
      caption: "Bilingual menu page",
    },
    {
      src: "/images/work/masala-murten-drinks.jpg",
      alt: "Drinks menu with an alcohol table and soft drinks list",
      width: 1669,
      height: 1300,
      caption: "Drinks menu",
    },
  ],
};

export default project;
