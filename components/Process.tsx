/**
 * Process — 4-step ladder. GWC-specific Heritage Trade Contractor voice.
 */
const STEPS = [
  {
    n: "01",
    title: "Site walkthrough",
    body: "We come to you, take measurements, and ask the right questions before any number hits paper. Free, in person, no obligation.",
  },
  {
    n: "02",
    title: "Scope & quote",
    body: "You get a written scope and fixed-price quote — no vague estimates that balloon after demo. Line-itemed so you can see where every dollar lands.",
  },
  {
    n: "03",
    title: "Permits & scheduling",
    body: "We pull the City permits, book the trades, and send you a realistic start-to-finish calendar. You always know what's happening tomorrow.",
  },
  {
    n: "04",
    title: "Build & sign-off",
    body: "We build to spec, keep the site clean, and walk you through every detail before final sign-off. One-year workmanship warranty on everything we touch.",
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="border-y border-[color:var(--divider-strong)] bg-[var(--surface)] py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-body text-[11px] font-medium uppercase tracking-[0.24em] text-[color:var(--ink-muted)]">
              How we work
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.04] tracking-tight text-[color:var(--ink-strong)] md:text-5xl">
              Four steps.{" "}
              <span className="italic text-[color:var(--accent-deep)]">No surprises.</span>
            </h2>
          </div>
          <p className="self-end font-body text-base text-[color:var(--ink-muted)] md:col-span-6 md:col-start-7">
            From the first phone call through the final walk-through, the same
            person runs your job. Not a salesperson handing you off — the contractor
            doing the work.
          </p>
        </div>

        <ol className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <li
              key={s.n}
              className="relative border-t-2 border-[color:var(--accent-primary)] pt-6"
            >
              <span className="font-body text-xs font-medium tracking-[0.18em] text-[color:var(--accent-deep)]">
                {s.n}
              </span>
              <h3 className="mt-3 font-display text-2xl font-semibold leading-tight text-[color:var(--ink-strong)]">
                {s.title}
              </h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-[color:var(--ink-muted)]">
                {s.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
