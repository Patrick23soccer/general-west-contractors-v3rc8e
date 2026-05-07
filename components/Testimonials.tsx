/**
 * Testimonials — 6 reviews from the Manus mockup.
 * Marked DEMO because they're AI-generated placeholder copy without specific
 * outcomes, dates, or photos. Real testimonials replace these post-launch.
 */
const TESTIMONIALS = [
  {
    name: "Sarah M.",
    location: "Toronto",
    body: "Walked me through every option, every trade-off. The bathroom came out exactly the way we sketched it on the kitchen table.",
    rating: 5,
  },
  {
    name: "David & Karen L.",
    location: "Etobicoke",
    body: "Cedar deck looks like furniture. The crew swept up every day before they left. We had neighbours come ask who built it.",
    rating: 5,
  },
  {
    name: "Michael R.",
    location: "Mississauga",
    body: "Permits, drawings, scheduling — they handled the entire renovation while I was at work. Final number matched the original quote.",
    rating: 5,
  },
  {
    name: "Jennifer T.",
    location: "Brampton",
    body: "Hardwood install was meticulous. They re-cut three planks I never would have noticed. That's the kind of detail you don't ask for, you just get.",
    rating: 5,
  },
  {
    name: "Robert & Lisa K.",
    location: "Vaughan",
    body: "Stair railing build was a tricky angle and they nailed it. Communication was constant — texts every morning with the day's plan.",
    rating: 5,
  },
  {
    name: "Amanda P.",
    location: "Scarborough",
    body: "Backyard fence and gate, finished in two weekends. Square, plumb, locked tight. They even fixed the neighbour's section that was leaning.",
    rating: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <span className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 14 14"
          aria-hidden
          fill={i < count ? "var(--accent-primary)" : "var(--divider-strong)"}
        >
          <path d="M7 0.5l1.95 4.45L13.5 5.6l-3.4 3.1.95 4.7L7 11.1 2.95 13.4l.95-4.7L0.5 5.6l4.55-.65z" />
        </svg>
      ))}
    </span>
  );
}

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="border-y border-[color:var(--divider-strong)] bg-[var(--surface-deep)] py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-body text-[11px] font-medium uppercase tracking-[0.24em] text-[color:var(--ink-muted)]">
              Client voices
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-medium leading-[1.04] tracking-tight text-[color:var(--ink-strong)] md:text-6xl">
              500 clients.{" "}
              <span className="italic text-[color:var(--accent-deep)]">100% satisfaction.</span>
            </h2>
          </div>
          <span className="demo-badge" title="Demo content — replaced post-launch">
            <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden fill="currentColor">
              <circle cx="5" cy="5" r="5" />
            </svg>
            Demo testimonials
          </span>
        </div>

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <li
              key={i}
              className="relative flex flex-col rounded-2xl border border-[color:var(--divider-strong)] bg-[var(--surface)] p-7 shadow-[0_2px_24px_-12px_oklch(0_0_0_/_0.18)]"
            >
              <Stars count={t.rating} />
              <blockquote className="mt-5 font-display text-lg font-medium leading-snug text-[color:var(--ink-strong)]">
                &ldquo;{t.body}&rdquo;
              </blockquote>
              <div className="mt-auto pt-6">
                <p className="font-body text-sm font-medium text-[color:var(--ink-strong)]">
                  {t.name}
                </p>
                <p className="font-body text-xs uppercase tracking-[0.16em] text-[color:var(--ink-muted)]">
                  {t.location}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-10 max-w-2xl font-body text-xs leading-relaxed text-[color:var(--ink-faint)]">
          Note for site owner: these testimonials are demo placeholders generated for
          visual layout only. Replace with verified Google / HomeStars reviews before
          launch — schema.org Review markup will be added at the same time.
        </p>
      </div>
    </section>
  );
}
