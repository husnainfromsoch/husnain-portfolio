"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { nav, navCta, site } from "@/content/site";
import { ArrowRight } from "@/components/icons";
import { ArrowBadge, RollingLabel } from "@/components/ui";

/** Serif wordmark: bold first word + italic second word (set in `site.logo`).
    Used in the navbar and footer. */
export function Logo() {
  return (
    <Link
      href="/"
      className="group inline-flex items-baseline font-serif text-[1.7rem] leading-none tracking-[-0.03em] sm:text-[1.9rem]"
      aria-label={`${site.brandFull}, home`}
    >
      <span className="font-bold">{site.logo.bold}</span>
      <span className="font-normal italic transition-colors duration-300 group-hover:text-accent">
        {site.logo.italic}
      </span>
    </Link>
  );
}

/** Is this nav link the current page? "/" only matches the home page itself. */
function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/** Desktop nav links. The current page is darker with a thin accent underline;
    the underline slides to whichever link the cursor is on. */
function NavLinks() {
  const pathname = usePathname();
  const listRef = useRef<HTMLUListElement>(null);
  const [line, setLine] = useState<{ left: number; width: number } | null>(null);
  const [highlighted, setHighlighted] = useState<string | undefined>(undefined);

  const activeHref = nav.find((item) => isActive(pathname, item.href))?.href;

  const moveTo = (href: string) => {
    const list = listRef.current;
    const el = list?.querySelector<HTMLElement>(`[data-href="${href}"] [data-label]`);
    if (el && list) {
      const listRect = list.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      setLine({ left: elRect.left - listRect.left, width: elRect.width });
    }
    setHighlighted(href);
  };

  useLayoutEffect(() => {
    if (activeHref) moveTo(activeHref);
    else {
      setLine(null);
      setHighlighted(undefined);
    }
    // re-measure on resize, since widths can shift
    const onResize = () => activeHref && moveTo(activeHref);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, activeHref]);

  return (
    <ul
      ref={listRef}
      onMouseLeave={() => (activeHref ? moveTo(activeHref) : (setLine(null), setHighlighted(undefined)))}
      className="relative hidden items-center gap-1 md:flex"
    >
      {line && (
        <motion.span
          aria-hidden="true"
          className="absolute bottom-1 h-[2px] rounded-full bg-accent"
          animate={{ left: line.left, width: line.width }}
          transition={{ type: "spring", stiffness: 380, damping: 34, mass: 0.7 }}
        />
      )}
      {nav.map((item) => {
        const active = isActive(pathname, item.href);
        const isHighlighted = highlighted === item.href;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              data-href={item.href}
              onMouseEnter={() => moveTo(item.href)}
              aria-current={active ? "page" : undefined}
              className={`relative z-10 block px-2.5 py-2.5 text-[15px] font-medium transition-colors duration-200 lg:px-4 ${
                isHighlighted || active ? "text-ink" : "text-ink/60 hover:text-ink"
              }`}
            >
              <span data-label>{item.label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled || open
          ? "border-line bg-paper shadow-[0_8px_24px_rgba(20,52,58,0.05)]"
          : "border-transparent bg-paper"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto grid h-[76px] max-w-[1280px] grid-cols-[1fr_auto] items-center px-5 sm:px-8 md:grid-cols-[1fr_auto_1fr]"
      >
        <Logo />

        <NavLinks />

        <div className="flex items-center justify-end gap-3">
          <Link
            href={navCta.href}
            data-audit
            className="group hidden min-h-[44px] items-center gap-2.5 whitespace-nowrap rounded-cta bg-accent px-5 text-[14.5px] font-semibold text-on-accent transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 hover:bg-ink hover:text-paper active:translate-y-0 active:scale-[0.98] sm:inline-flex lg:pl-5 lg:pr-1.5"
          >
            <RollingLabel>{navCta.label}</RollingLabel>
            <ArrowBadge className="hidden size-8 lg:flex" />
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex size-11 items-center justify-center rounded-full border border-line bg-card md:hidden"
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 block h-0.5 w-5 bg-ink transition-transform duration-300 ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 block h-0.5 w-5 bg-ink transition-transform duration-300 ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-paper md:hidden">
          <ul className="mx-auto max-w-[1280px] px-5 py-4 sm:px-8">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-line py-4 font-display text-2xl font-bold tracking-[-0.02em]"
                >
                  {item.label}
                  <ArrowRight className="size-5 text-accent" />
                </Link>
              </li>
            ))}
            <li className="pt-5 pb-2">
              <Link
                href={navCta.href}
                data-audit
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-cta bg-accent px-5 py-3.5 text-base font-semibold text-on-accent"
              >
                {navCta.label}
                <ArrowRight className="size-5" />
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
