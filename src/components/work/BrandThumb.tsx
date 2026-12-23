import Image from "next/image";
import type { Project } from "@/content/projects/types";

/* Premium project thumbnail: the live site in a clean browser window that fills
   the card, with the client's brand colour as a slim frame around it.
   Colour + screenshot come from each project file (`brand`). Projects without
   `brand` fall back to their plain cover image. */
export default function BrandThumb({
  project,
  sizes,
  compact = false,
}: {
  project: Project;
  sizes: string;
  /** Small tiles (hero strip, list thumbnails): slimmer browser bar, no address */
  compact?: boolean;
}) {
  const brand = project.brand;

  if (!brand) {
    return (
      <Image
        src={project.cover.src}
        alt={project.cover.alt}
        fill
        sizes={sizes}
        style={{ objectPosition: project.cover.position ?? "center" }}
        className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
      />
    );
  }

  const domain = project.liveUrl?.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

  return (
    <div className="absolute inset-0" style={{ backgroundColor: brand.color }}>
      <div
        className={`absolute flex flex-col overflow-hidden bg-card ${
          compact
            ? "inset-[4%] rounded-[12px]"
            : "inset-2.5 rounded-[20px] sm:inset-4 sm:rounded-[24px]"
        }`}
      >
        {/* Browser bar */}
        <div
          className={`flex shrink-0 items-center border-b border-black/[0.06] bg-card ${
            compact ? "h-3.5 gap-1 px-2 [&>span]:size-1" : "h-7 gap-1.5 px-4 sm:h-8 sm:px-5 [&>span]:size-2"
          }`}
        >
          <span className="rounded-full bg-[#FF5F57]" />
          <span className="rounded-full bg-[#FEBC2E]" />
          <span className="rounded-full bg-[#28C840]" />
          {domain && !compact && (
            <span className="mx-auto max-w-[60%] truncate rounded-full bg-black/[0.05] px-3 py-0.5 text-[10px] font-medium text-black/55 sm:text-[11px]">
              {domain}
            </span>
          )}
        </div>
        {/* The screenshot fills the rest of the window, always showing the top of the site */}
        <div className="relative min-h-0 flex-1 overflow-hidden">
          <Image
            src={brand.shot}
            alt={project.cover.alt}
            fill
            sizes={sizes}
            className={`object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${
              compact ? "origin-top-left object-left-top" : "origin-top object-top"
            }`}
          />
        </div>
      </div>
    </div>
  );
}
