import type { Metadata } from "next";
import { Gochi_Hand, Hanken_Grotesk, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AuditForm from "@/components/AuditForm";
import SmoothScroll from "@/components/SmoothScroll";
import { a11y, site } from "@/content/site";

/* Hanken Grotesk for the whole site: headings and body text. */
const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

/* Serif for big editorial headings (About page). Use the `font-serif` class. */
const serif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

/* Handwriting for small margin notes. Use the `font-hand` class. */
const hand = Gochi_Hand({
  variable: "--font-gochi",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.brandFull}`,
  },
  description:
    "Your business, running while you sleep. I build n8n automations that run daily operations, plus Shopify stores and websites. Live work for clients in Sweden, Estonia, Switzerland, the UK and Pakistan.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${hanken.variable} ${serif.variable} ${hand.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <a href="#main" className="skip-link">
          {a11y.skipLink}
        </a>
        <SmoothScroll />
        <Navbar />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer />
        <AuditForm />
      </body>
    </html>
  );
}
