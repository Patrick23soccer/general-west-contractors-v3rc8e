/**
 * TrustStrip — credentials + reassurance bar.
 */
export function TrustStrip() {
  const items = [
    "Established 2016",
    "Licensed & Insured",
    "10+ Years",
    "500+ Clients",
    "5/5 Google Reviews",
    "100% Satisfaction",
  ];
  return (
    <section
      aria-label="Credentials"
      className="border-y border-[color:var(--divider-strong)] bg-[var(--surface-deep)] py-7"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-6 md:justify-between">
        {items.map((item, i) => (
          <span
            key={i}
            className="font-body text-[11px] font-medium uppercase tracking-[0.22em] text-[color:var(--ink-muted)]"
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
