/**
 * Services — full 8-card showcase. Real GWC service set, verbatim names.
 * Heritage Trade Contractor signature: warm cream cards with walnut ink + rust accent.
 */
const SERVICES = [
  {
    title: "Bathroom Renovations",
    body: "Full gut-and-rebuild — demo, waterproofing, tile, fixtures, vanity, and finish trim. One coordinated crew, one project manager, one schedule.",
    tag: "Most requested",
  },
  {
    title: "Deck Building",
    body: "Pressure-treated, cedar, or composite decks with proper footings, ledger flashing, and the city permit pulled on your behalf.",
    tag: null,
  },
  {
    title: "Fencing & Gates",
    body: "Privacy fences, board-on-board, lattice, and custom gates — set in concrete, square to your property line, built to last winters.",
    tag: null,
  },
  {
    title: "Flooring",
    body: "Engineered hardwood, luxury vinyl plank, tile, and laminate. Subfloor leveled and prepped before the first plank goes down.",
    tag: null,
  },
  {
    title: "Staircases & Railings",
    body: "Custom stair systems and railings in wood or steel — built to Ontario Building Code for indoor staircases, exterior decks, and porches.",
    tag: null,
  },
  {
    title: "Drywall",
    body: "Hang, mud, sand, and prime — Level 4 finish on every wall. Patches and full rooms done dust-controlled and paint-ready.",
    tag: null,
  },
  {
    title: "Tile Work",
    body: "Bathroom walls, kitchen backsplashes, mudrooms, and floors. Schluter waterproofing on all wet zones, tight grout lines, no sagging shelves.",
    tag: null,
  },
  {
    title: "General Contracting",
    body: "Full-scope project management: permits, sub-trades, scheduling, and a single point of contact from kickoff through final sign-off.",
    tag: "Whole-project",
  },
];

export function Services() {
  return (
    <section id="services" className="bg-[var(--surface)] py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="font-body text-[11px] font-medium uppercase tracking-[0.24em] text-[color:var(--ink-muted)]">
              What we build
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.04] tracking-tight text-[color:var(--ink-strong)] md:text-6xl">
              Eight trades, one crew,{" "}
              <span className="italic text-[color:var(--accent-deep)]">one accountable name</span>{" "}
              on the job.
            </h2>
          </div>
          <p className="font-body text-base text-[color:var(--ink-muted)] md:col-span-4 md:col-start-9">
            Every project is run by a working contractor — not a salesperson handing
            it off. We do the work in-house and keep the same crew on your job from
            demo to handover.
          </p>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-[color:var(--divider-strong)] bg-[color:var(--divider-strong)] md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <article
              key={i}
              className="group relative bg-[var(--surface)] p-8 transition hover:bg-[var(--surface-deep)]"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="font-body text-[10px] font-medium uppercase tracking-[0.2em] text-[color:var(--ink-faint)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s.tag ? (
                  <span className="rounded-full border border-[color:oklch(from_var(--accent-primary)_l_c_h_/_0.35)] bg-[color:oklch(from_var(--accent-primary)_l_c_h_/_0.08)] px-2 py-0.5 font-body text-[10px] font-medium uppercase tracking-[0.14em] text-[color:var(--accent-deep)]">
                    {s.tag}
                  </span>
                ) : null}
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold leading-tight text-[color:var(--ink-strong)]">
                {s.title}
              </h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-[color:var(--ink-muted)]">
                {s.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
