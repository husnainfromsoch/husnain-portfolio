import Image from "next/image";
import Link from "next/link";
import { RiLinkedinFill, RiTwitterXLine } from "react-icons/ri";
import { ArrowUpRight } from "@/components/icons";
import { getProject } from "@/content/projects";
import { primaryService } from "@/content/projects/stats";

export interface VoiceTestimonialItem {
  /** Client photo in /public, e.g. "/images/testimonials/anna.jpg". Initial is shown if empty. */
  image?: string;
  name: string;
  jobtitle: string;
  text: string;
  /** Case study slug: adds the service tag and a thumbnail linking to the project. */
  project?: string;
  /** Link to the client's LinkedIn / X / website. Icon is hidden if empty. */
  social?: string;
}

interface VoiceTestimonialProps {
  testimonials: VoiceTestimonialItem[];
}

/* Card colour pattern, repeated. Mixes light, dark and accent cards so the
   wall doesn't read as one flat block. */
const tones = ["light", "dark", "light", "accent", "light", "light", "dark", "light", "accent"] as const;
type Tone = (typeof tones)[number];

const toneStyles: Record<
  Tone,
  { card: string; quote: string; pill: string; sub: string; rule: string; avatar: string }
> = {
  light: {
    card: "bg-card text-ink border border-line",
    quote: "text-accent",
    pill: "border-line text-ink/70",
    sub: "text-muted",
    rule: "border-line",
    avatar: "bg-accent text-on-accent",
  },
  dark: {
    card: "bg-black text-paper border border-black",
    quote: "text-accent",
    pill: "border-paper/20 text-paper/75",
    sub: "text-paper/60",
    rule: "border-paper/15",
    avatar: "bg-accent text-on-accent",
  },
  accent: {
    card: "bg-accent text-on-accent border border-accent",
    quote: "text-ink",
    pill: "border-ink/25 text-ink/80",
    sub: "text-ink/70",
    rule: "border-ink/20",
    avatar: "bg-ink text-paper",
  },
};

function SocialIcon({ url }: { url: string }) {
  if (url.includes("linkedin.com")) return <RiLinkedinFill size={16} />;
  if (url.includes("twitter.com") || url.includes("x.com"))
    return <RiTwitterXLine size={16} />;
  return <ArrowUpRight className="size-4" />;
}

function Card({ t, tone }: { t: VoiceTestimonialItem; tone: Tone }) {
  const s = toneStyles[tone];
  const project = t.project ? getProject(t.project) : undefined;
  const [company, country] = t.jobtitle.split(" · ");

  return (
    <li
      className={`mb-5 break-inside-avoid rounded-[28px] p-7 transition-transform duration-300 motion-safe:hover:-translate-y-1.5 sm:p-8 ${s.card}`}
    >
      {/* Big quote mark + service tag */}
      <div className="flex items-start justify-between gap-4">
        <span
          aria-hidden="true"
          className={`font-display text-7xl font-bold leading-[0.8] ${s.quote}`}
        >
          &ldquo;
        </span>
        {project && (
          <span
            className={`mt-1 shrink-0 rounded-full border px-3 py-1 text-xs font-medium ${s.pill}`}
          >
            {primaryService(project)}
          </span>
        )}
      </div>

      <blockquote className="mt-3 font-display text-[17px] font-medium leading-[1.6] tracking-[-0.01em] sm:text-lg">
        {t.text}
      </blockquote>

      {/* Who said it + the project it's about */}
      <div className={`mt-7 flex items-center gap-3 border-t pt-5 ${s.rule}`}>
        {t.image ? (
          <Image
            src={t.image}
            alt={t.name}
            width={44}
            height={44}
            sizes="44px"
            className="size-11 shrink-0 rounded-full object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className={`flex size-11 shrink-0 items-center justify-center rounded-full font-display text-base font-bold ${s.avatar}`}
          >
            {t.name.replace(/[^A-Za-z]/g, "").charAt(0) || "•"}
          </span>
        )}

        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 font-display text-[15px] font-semibold">
            <span className="truncate">{t.name}</span>
            {t.social && (
              <a
                href={t.social}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.name} profile`}
                className="opacity-70 transition-opacity hover:opacity-100"
              >
                <SocialIcon url={t.social} />
              </a>
            )}
          </p>
          <p className={`truncate text-xs sm:text-[13px] ${s.sub}`}>
            {company}
            {country && <> · {country}</>}
          </p>
        </div>

        {project && (
          <Link
            href={`/work/${project.slug}`}
            aria-label={`See the ${project.title} project`}
            className="group relative size-12 shrink-0 overflow-hidden rounded-xl"
          >
            <Image
              src={project.cover.src}
              alt=""
              fill
              sizes="48px"
              className="object-cover object-top transition-transform duration-300 group-hover:scale-110"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-black/55 text-paper opacity-0 transition-opacity group-hover:opacity-100">
              <ArrowUpRight className="size-4" />
            </span>
          </Link>
        )}
      </div>
    </li>
  );
}

/** Masonry wall of testimonial cards in mixed light / dark / accent tones. */
export function VoiceTestimonial({ testimonials }: VoiceTestimonialProps) {
  return (
    <ul className="columns-1 gap-5 sm:columns-2 lg:columns-3">
      {testimonials.map((t, i) => (
        <Card key={i} t={t} tone={tones[i % tones.length]} />
      ))}
    </ul>
  );
}

export default VoiceTestimonial;
