import Link from "next/link";
import { FaInstagram, FaLinkedinIn, FaRegEnvelope, FaWhatsapp } from "react-icons/fa6";
import type { IconType } from "react-icons";
import { footer, nav, site, socials } from "@/content/site";
import { ArrowUpRight } from "@/components/icons";
import { Container } from "@/components/ui";
import Reveal from "@/components/Reveal";

/* Which logo to draw for each entry in `socials` (see src/content/site.ts) */
const socialIcons: Record<string, IconType> = {
  linkedin: FaLinkedinIn,
  instagram: FaInstagram,
  whatsapp: FaWhatsapp,
  email: FaRegEnvelope,
};

export default function Footer() {
  const pages = [...nav, { label: "FAQ", href: "/#faq" }];

  return (
    /* One solid black block that closes the page. Flat top edge, sitting
       flush against the last section, so the footer reads as part of the
       page instead of a separate strip floating at the bottom. */
    <footer className="mt-20 bg-black text-paper sm:mt-24">
      <Container className="py-8 sm:py-10">
        {/* ---------- Brand / pages / social ---------- */}
        <div className="grid gap-10 pt-4 md:grid-cols-[1.3fr_0.7fr_1.2fr] md:gap-10 md:pt-6">
          {/* Sits on the bottom line of the footer: statement, details, then a
              large wordmark sized to the width of this column (cqw). */}
          <Reveal className="@container flex flex-col justify-end">
            <p className="text-balance font-display text-[clamp(1.75rem,2.5vw,2.25rem)] font-semibold leading-[1.12] tracking-[-0.02em]">
              {footer.statement.text}{" "}
              <em className="whitespace-nowrap text-accent">{footer.statement.highlight}</em>
            </p>
            <p className="mt-4 max-w-md text-pretty font-display text-[17px] italic leading-[1.5] text-paper/75">
              {footer.tagline}
            </p>
            <p className="mt-3 text-sm text-paper/60">{site.location}</p>
            <Link
              href="/"
              aria-label={`${site.brand}, home`}
              className="mt-5 block w-fit whitespace-nowrap font-display text-[min(19cqw,5.5rem)] leading-[0.95] tracking-[-0.04em] transition-colors duration-300 hover:text-accent"
            >
              <span className="font-bold">{site.logo.bold}</span>
              <span className="italic">{site.logo.italic}</span>
            </Link>
          </Reveal>

          <Reveal delay={0.08}>
            <nav aria-label="Footer">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-paper/45">
                {footer.sitemapHeading}
              </p>
              <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5 md:grid-cols-1">
                {pages.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-lg font-medium text-paper/80 transition-colors hover:text-accent"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>

          <Reveal delay={0.16}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-paper/45">
                {footer.socialsHeading}
              </p>
              {/* Each link is a full-width row: logo, name, what it's for. */}
              <ul className="mt-4 divide-y divide-paper/12">
                {socials.map((s) => {
                  const Icon = socialIcons[s.icon];
                  return (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group flex items-center gap-4 py-3 transition-colors hover:text-accent"
                      >
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-small border border-paper/15 transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                          <Icon className="size-[1.1rem]" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-base font-semibold leading-tight">
                            {s.label}
                          </span>
                          <span className="block text-sm text-paper/50">{s.note}</span>
                        </span>
                        <ArrowUpRight className="ml-auto size-4 text-paper/40 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </footer>
  );
}
