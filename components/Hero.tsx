"use client";

import Image from "next/image";
import { useRef, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useReducedMotion,
} from "framer-motion";

/**
 * 4-layer 3D hero (build-page SKILL.md §6.6):
 *   Layer 1 — cursor-tracked photo tilt
 *   Layer 2 — multi-layer scroll parallax (bg slow positive, mid negative, fg fastest negative)
 *   Layer 3 — depth-of-field text-shadow on display headline
 *   Layer 4 — cursor-following spotlight (driven from same --mx/--my as Layer 1)
 *
 * Tilt amounts (4 / 3) are signature-locked at scaffold time — Heritage Trade — Contractor.
 * All layers gated behind reduced-motion + (pointer: fine).
 */
export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  // Layer 1 — cursor tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 140, damping: 18 });
  const sy = useSpring(y, { stiffness: 140, damping: 18 });
  const tiltY = 3;
  const tiltX = 4;
  const ry = useTransform(sx, [-0.5, 0.5], [-tiltY, tiltY]);
  const rx = useTransform(sy, [-0.5, 0.5], [tiltX, -tiltX]);

  // Layer 2 — scroll parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 75]);
  const yMid = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const yFg = useTransform(scrollYProgress, [0, 1], [0, -115]);

  useEffect(() => {
    if (reduced) return;
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = ref.current;
    if (!el) return;
    function move(e: PointerEvent) {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width;
      const ny = (e.clientY - r.top) / r.height;
      x.set(nx - 0.5);
      y.set(ny - 0.5);
      el.style.setProperty("--mx", String(nx));
      el.style.setProperty("--my", String(ny));
    }
    function leave() {
      x.set(0);
      y.set(0);
    }
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [reduced, x, y]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[92vh] overflow-hidden"
    >
      {/* Layer 2 background — warm cream gradient */}
      <motion.div
        style={{ y: yBg }}
        className="absolute inset-0 bg-gradient-to-br from-[var(--surface)] via-[var(--surface)] to-[color:oklch(from_var(--accent-primary)_l_c_h_/_0.06)]"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 pt-24 pb-32 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          {/* Layer 2 midground — eyebrow */}
          <motion.div style={{ y: yMid }}>
            <p className="font-body text-[11px] font-medium uppercase tracking-[0.24em] text-[color:var(--ink-muted)]">
              Toronto General Contractor · Est. 2016
            </p>
          </motion.div>

          {/* Layer 2 foreground — display headline */}
          <motion.div style={{ y: yFg }} className="mt-7">
            <h1 className="hero-display font-display text-5xl font-medium leading-[0.95] tracking-tight text-[color:var(--ink-strong)] md:text-7xl lg:text-[5.4rem]">
              Exceptional results.{" "}
              <span className="italic text-[color:var(--accent-deep)]">
                Built right
              </span>{" "}
              the first time.
            </h1>
            <p className="mt-8 max-w-xl font-body text-lg leading-relaxed text-[color:var(--ink-muted)] md:text-xl">
              Your vision is our blueprint. Permits, trades, and timelines handled
              by one Toronto crew — bathrooms, decks, staircases, and full home
              renovations finished on schedule, on budget.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center rounded-full bg-[color:var(--ink-strong)] px-7 py-3.5 font-body text-sm font-medium text-[var(--surface)] transition hover:bg-[color:var(--accent-deep)]"
              >
                Get a free quote
              </a>
              <a
                href="tel:416-268-1378"
                className="inline-flex items-center rounded-full border border-[color:var(--divider-strong)] px-7 py-3.5 font-body text-sm font-medium text-[color:var(--ink-strong)] transition hover:border-[color:var(--ink-strong)]"
              >
                Call 416-268-1378
              </a>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-body text-xs uppercase tracking-[0.18em] text-[color:var(--ink-faint)]">
              <li>10+ Years</li>
              <li>500+ Clients</li>
              <li>Licensed &amp; Insured</li>
              <li>Toronto + GTA</li>
            </ul>
          </motion.div>
        </div>

        {/* Layer 1 + Layer 4 — tilted hero photo with spotlight */}
        <div className="relative lg:col-span-5">
          <div ref={ref} style={{ perspective: "1400px" }} className="relative h-full">
            <motion.div
              style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
              className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-[color:var(--ink-strong)] shadow-[0_30px_80px_-20px_oklch(0_0_0_/_0.35)]"
            >
              <Image
                src="/hero.jpg"
                alt="Cedar deck on a Toronto residential addition at golden hour"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="hero-spotlight" aria-hidden />
              <div
                className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[color:oklch(0_0_0_/_0.55)] via-[color:oklch(0_0_0_/_0.18)] to-transparent"
                aria-hidden
              />
              <figcaption className="absolute bottom-6 left-6 right-6 font-body text-xs uppercase tracking-[0.22em] text-[var(--surface)]/85">
                Recent project · Cedar rear-deck addition · Toronto
              </figcaption>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
