"use client";

import { useEffect, useState } from "react";

/**
 * Editorial navigation bar — wordmark left, nav center, phone CTA right.
 * Becomes opaque after the user scrolls past the hero band.
 */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 border-b transition-all duration-300 ${
        scrolled
          ? "border-[color:var(--divider-strong)] bg-[color:oklch(from_var(--surface)_l_c_h_/_0.92)] backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <a href="#" className="flex items-baseline gap-2 font-display text-lg font-semibold tracking-tight text-[color:var(--ink-strong)]">
          General West
          <span className="font-body text-[10px] font-medium uppercase tracking-[0.22em] text-[color:var(--ink-faint)]">
            Contractors
          </span>
        </a>
        <nav className="hidden items-center gap-8 font-body text-sm text-[color:var(--ink-muted)] md:flex">
          <a href="#services" className="transition hover:text-[color:var(--ink-strong)]">
            Services
          </a>
          <a href="#process" className="transition hover:text-[color:var(--ink-strong)]">
            Process
          </a>
          <a href="#testimonials" className="transition hover:text-[color:var(--ink-strong)]">
            Reviews
          </a>
          <a href="#service-area" className="transition hover:text-[color:var(--ink-strong)]">
            Service Area
          </a>
        </nav>
        <a
          href="tel:416-268-1378"
          className="inline-flex items-center rounded-full border border-[color:var(--divider-strong)] bg-[var(--surface)] px-4 py-2 font-body text-xs font-medium text-[color:var(--ink-strong)] transition hover:border-[color:var(--ink-strong)] md:px-5 md:text-sm"
        >
          416-268-1378
        </a>
      </div>
    </header>
  );
}
