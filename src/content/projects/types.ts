/* Shape of a single case study. Every file in this folder follows it. */
export type Project = {
  slug: string;
  title: string;
  /** Outcome-style headline shown on the Work card and as the case study's big heading */
  headline?: string;
  client: string;
  /** Short country label, shown on the Work grid card */
  country: string;
  /** Fuller market description, shown on the case study page */
  market: string;
  industry: string;
  role: string;
  /** Must match slugs in site.ts `services` */
  services: ("shopify" | "websites" | "automation" | "claude-code" | "social")[];
  /** Comma-joined display label built from `services` */
  serviceLabel: string;
  stack: string[];
  year: string;
  /** External URL to the live client site, opened in a new tab */
  liveUrl?: string;
  summary: string;
  /** Short text for the small home page cards. Keep it around 90-95 characters
      so all three cards take the same number of lines. Falls back to `summary`. */
  cardSummary?: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  /** Real, qualitative outcomes — no invented numbers */
  results: string[];
  /** Up to 3 headline numbers, e.g. { value: "4×", label: "Profile views in 60 days" }.
      Only real numbers. Leave out and the page shows simple project facts instead. */
  stats?: { value: string; label: string }[];
  closing: string;
  /** `position` picks which part of the image shows when it is cropped, e.g. "left" or "75% center" */
  cover: { src: string; alt: string; position?: string };
  /** Branded thumbnail on the Work grid and home page: a solid brand colour behind
      a browser window showing `shot` (a screenshot of the live site, top part shown). */
  brand?: { color: string; shot: string };
  /** 1–2 screenshots stacked on the right of the case study hero, shown whole (never cropped).
      Leave out and the first two gallery images are used. width/height = real pixel size. */
  hero?: { src: string; alt: string; width: number; height: number }[];
  /** Gallery screenshots, shown uncropped. width/height = the file's real pixel size.
      `caption` is an optional short label shown under the image. */
  images: { src: string; alt: string; width: number; height: number; caption?: string }[];
  featured?: boolean;
};
