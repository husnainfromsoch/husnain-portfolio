import Image from "next/image";
import { workPage } from "@/content/site";
import { Button, Container } from "@/components/ui";
import { ArrowUpRight } from "@/components/icons";
import Reveal from "@/components/Reveal";

type Props = {
  headingStart: string;
  /** Shown in the accent colour, kept on one line */
  headingAccent: string;
  text: string;
  /** Second button. `external` opens in a new tab with an outward arrow. */
  secondary: { label: string; href: string; external?: boolean };
  /** Extra classes for the outer section, e.g. a top border */
  className?: string;
};

/** Round photo + one question + two buttons.
    Used at the bottom of every case study and on the Services page. */
export default function ChatCta({ headingStart, headingAccent, text, secondary, className = "" }: Props) {
  const { primary, photo } = workPage.chatCta;

  return (
    <section className={`py-10 sm:py-14 ${className}`}>
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-card border border-line bg-card shadow-[0_30px_60px_-30px_rgba(20,52,58,0.18)]">
            {/* Faint dot grid */}
            <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full text-ink opacity-[0.09]">
              <defs>
                <pattern id="chat-dots" width="22" height="22" patternUnits="userSpaceOnUse">
                  <circle cx="1.5" cy="1.5" r="1.2" fill="currentColor" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#chat-dots)" />
            </svg>

            <div className="relative flex flex-col items-center gap-6 px-6 py-8 text-center sm:px-10 sm:py-10 md:flex-row md:gap-10 md:text-left lg:px-14 lg:py-11">
              <div className="relative size-28 shrink-0 overflow-hidden rounded-full border-[5px] border-card bg-accent-soft shadow-[0_14px_30px_-12px_rgba(20,52,58,0.3)] sm:size-32 lg:size-36">
                <Image src={photo.src} alt={photo.alt} fill sizes="144px" className="object-cover object-top pt-2" />
              </div>

              <div className="min-w-0">
                <h2 className="font-display text-[clamp(1.55rem,2.8vw,2.3rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
                  {headingStart} <span className="whitespace-nowrap text-accent">{headingAccent}</span>
                </h2>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-base">{text}</p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
                  <Button href="/contact" variant="ink" audit>
                    {primary}
                  </Button>
                  {secondary.external ? (
                    <a
                      href={secondary.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group inline-flex items-center gap-2 rounded-cta border border-line bg-card px-7 py-3.5 text-sm font-semibold text-ink shadow-sm transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-ink"
                    >
                      {secondary.label}
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  ) : (
                    <Button href={secondary.href} variant="outline">
                      {secondary.label}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
