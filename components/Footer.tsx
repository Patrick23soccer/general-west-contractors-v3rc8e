export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[color:var(--divider-strong)] bg-[var(--surface-deep)] py-16">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-2xl font-semibold text-[color:var(--ink-strong)]">
            General West Contractors
          </p>
          <p className="mt-3 max-w-md font-body text-sm leading-relaxed text-[color:var(--ink-muted)]">
            Toronto&apos;s trusted general contractor since 2016. Bathrooms,
            decks, fencing, flooring, staircases, drywall, tile, and full home
            renovations across the GTA.
          </p>
        </div>
        <div className="font-body text-sm">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[color:var(--ink-faint)]">
            Service area
          </p>
          <p className="mt-3 text-[color:var(--ink-muted)]">
            Toronto, Etobicoke, Mississauga,
            <br />
            Brampton, Vaughan, Scarborough
          </p>
        </div>
        <div className="font-body text-sm">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[color:var(--ink-faint)]">
            Contact
          </p>
          <p className="mt-3 text-[color:var(--ink-muted)]">
            <a href="tel:416-268-1378" className="hover:text-[color:var(--accent-deep)]">
              416-268-1378
            </a>
            <br />
            <a
              href="mailto:georgewedderburn.george@gmail.com"
              className="break-all hover:text-[color:var(--accent-deep)]"
            >
              georgewedderburn.george@gmail.com
            </a>
          </p>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 font-body text-xs text-[color:var(--ink-faint)]">
        <p>
          &copy; {year} General West Contractors. All rights reserved. Licensed
          &amp; insured.
        </p>
        <p className="flex gap-5">
          <a href="/privacy" className="hover:text-[color:var(--accent-deep)] hover:underline">
            Privacy
          </a>
          <a href="/terms" className="hover:text-[color:var(--accent-deep)] hover:underline">
            Terms
          </a>
        </p>
      </div>
    </footer>
  );
}
