export function CTA() {
  return (
    <section className="bg-[color:var(--ink-strong)] py-28 text-[var(--surface)]">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <p className="font-body text-[11px] font-medium uppercase tracking-[0.24em] text-[color:oklch(from_var(--accent-primary)_l_c_h)]">
          Ready to start?
        </p>
        <h2 className="mt-5 font-display text-4xl font-medium leading-[1.04] tracking-tight md:text-6xl">
          Tell us what you&apos;re building.{" "}
          <span className="italic text-[color:var(--accent-secondary)]">
            We&apos;ll come measure.
          </span>
        </h2>
        <p className="mx-auto mt-7 max-w-xl font-body text-base text-[color:oklch(from_var(--surface)_l_c_h_/_0.75)] md:text-lg">
          A site visit is free. A real, line-itemed quote arrives within five
          business days. No deposit until you sign.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center rounded-full bg-[color:var(--accent-primary)] px-8 py-4 font-body text-sm font-medium text-[var(--surface)] transition hover:bg-[color:var(--accent-deep)]"
          >
            Start the brief
          </a>
          <a
            href="tel:416-268-1378"
            className="inline-flex items-center rounded-full border border-[color:oklch(from_var(--surface)_l_c_h_/_0.4)] px-8 py-4 font-body text-sm font-medium text-[var(--surface)] transition hover:bg-[color:oklch(from_var(--surface)_l_c_h_/_0.08)]"
          >
            Call 416-268-1378
          </a>
        </div>
      </div>
    </section>
  );
}
