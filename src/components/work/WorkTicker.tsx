import Link from "next/link";
import { workPage } from "@/content/site";
import { ArrowUpRight, Sparkle } from "@/components/icons";

/** Full-width accent strip with the closing line scrolling past.
    The whole strip is one link to the contact page. */
export default function WorkTicker() {
  const { text, cta, href } = workPage.ticker;
  const items = Array.from({ length: 4 });

  return (
    <section className="px-2.5 sm:px-4">
      <Link
        href={href}
        aria-label={`${text} — ${cta}`}
        className="group relative block overflow-hidden rounded-[28px] bg-accent py-8 text-on-accent transition-colors duration-500 hover:bg-ink hover:text-paper sm:rounded-card sm:py-12"
      >
        <div className="flex">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden="true"
              className="animate-marquee flex shrink-0 items-center group-hover:[animation-play-state:paused]"
              style={{ ["--marquee-duration" as string]: "28s" }}
            >
              {items.map((_, i) => (
                <span key={i} className="flex shrink-0 items-center">
                  <span className="whitespace-nowrap px-6 font-display text-[clamp(2.5rem,7vw,6.5rem)] font-bold leading-none tracking-[-0.05em] sm:px-10">
                    {text}
                  </span>
                  <Sparkle className="size-10 shrink-0 transition-colors duration-500 group-hover:text-accent sm:size-16" />
                </span>
              ))}
            </div>
          ))}
        </div>

        <span className="mx-auto mt-6 flex w-fit items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper transition-colors duration-500 group-hover:bg-accent group-hover:text-on-accent sm:mt-8">
          {cta}
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
        </span>
      </Link>
    </section>
  );
}
