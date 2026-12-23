import Image from "next/image";
import type { Project } from "@/content/projects/types";

/* Premium project thumbnail: the client's brand colour as a solid backdrop,
   with the live site shown in a clean browser window rising from the bottom.
   Colour + screenshot come from each project file (`brand`). Projects without
   `brand` fall back to their plain cover image. */
export default function BrandThumb({
  project,
  sizes,
  wide = false,
}: {
  project: Project;
  sizes: string;
  wide?: boolean;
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
        className={`absolute -bottom-6 max-h-[calc(81%+1.5rem)] overflow-hidden rounded-t-[14px] bg-card shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-3 sm:rounded-t-[18px] ${
          wide ? "inset-x-[14%]" : "inset-x-[8%]"
        }`}
      >
        {/* Browser bar */}
        <div className="flex h-7 items-center gap-1.5 border-b border-black/[0.06] bg-card px-3 sm:h-8">
          <span className="size-2 rounded-full bg-[#FF5F57]" />
          <span className="size-2 rounded-full bg-[#FEBC2E]" />
          <span className="size-2 rounded-full bg-[#28C840]" />
          {domain && (
            <span className="mx-auto max-w-[60%] truncate rounded-full bg-black/[0.05] px-3 py-0.5 text-[10px] font-medium text-black/55 sm:text-[11px]">
              {domain}
            </span>
          )}
        </div>
        {/* Full width of the screenshot, cut off at the bottom of the card */}
        <Image
          src={brand.shot}
          alt={project.cover.alt}
          width={1600}
          height={1000}
          sizes={sizes}
          className="block h-auto w-full pb-6"
        />
      </div>
    </div>
  );
}
