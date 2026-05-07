/**
 * ServiceArea — the GTA cities GWC covers. Helps local SEO + reassures
 * neighbourhood-level prospects.
 */
const CITIES = [
  { name: "Toronto", note: "Etobicoke, North York, Scarborough" },
  { name: "Mississauga", note: "Cooksville, Port Credit, Erindale" },
  { name: "Brampton", note: "Bramalea, Springdale, Mount Pleasant" },
  { name: "Vaughan", note: "Woodbridge, Maple, Concord" },
  { name: "Etobicoke", note: "Mimico, Long Branch, The Kingsway" },
  { name: "Scarborough", note: "Agincourt, Cliffside, Birchcliff" },
];

export function ServiceArea() {
  return (
    <section id="service-area" className="mx-auto max-w-7xl px-6 py-28">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-body text-[11px] font-medium uppercase tracking-[0.24em] text-[color:var(--ink-muted)]">
            Service area
          </p>
          <h2 className="mt-4 font-display text-4xl font-medium leading-[1.04] tracking-tight text-[color:var(--ink-strong)] md:text-5xl">
            Toronto + the{" "}
            <span className="italic text-[color:var(--accent-deep)]">whole GTA</span>.
          </h2>
          <p className="mt-6 font-body text-base leading-relaxed text-[color:var(--ink-muted)]">
            We work across the Greater Toronto Area, from downtown gut-renovations
            to suburban deck builds. If you're outside the listed cities and the
            project is right, give us a call — we travel for the right job.
          </p>
          <a
            href="tel:416-268-1378"
            className="mt-8 inline-flex items-center font-body text-sm font-medium text-[color:var(--accent-deep)] underline-offset-4 hover:underline"
          >
            Call 416-268-1378 to ask &rarr;
          </a>
        </div>

        <ul className="grid gap-px overflow-hidden rounded-2xl border border-[color:var(--divider-strong)] bg-[color:var(--divider-strong)] sm:grid-cols-2 md:col-span-7">
          {CITIES.map((c) => (
            <li
              key={c.name}
              className="bg-[var(--surface)] p-6 transition hover:bg-[var(--surface-deep)]"
            >
              <p className="font-display text-2xl font-semibold text-[color:var(--ink-strong)]">
                {c.name}
              </p>
              <p className="mt-2 font-body text-xs uppercase tracking-[0.16em] text-[color:var(--ink-faint)]">
                {c.note}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
