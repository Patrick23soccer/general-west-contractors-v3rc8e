"use client";

import { useEffect, useState } from "react";

/**
 * StickyCTA — appears after the user scrolls past the hero (~70vh).
 * Hidden on small screens via tailwind's md: prefix to avoid covering content.
 */
export function StickyCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > window.innerHeight * 0.7);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <a
      href="#contact"
      className="fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-full bg-[color:var(--accent-primary)] px-6 py-3 font-body text-sm font-medium text-[var(--surface)] shadow-[0_10px_30px_-8px_oklch(0_0_0_/_0.4)] transition hover:bg-[color:var(--accent-deep)] md:inline-flex"
    >
      Get a free quote
    </a>
  );
}
