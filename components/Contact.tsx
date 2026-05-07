"use client";

import { useState } from "react";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("bad_status");
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className="bg-[var(--surface)] py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-body text-[11px] font-medium uppercase tracking-[0.24em] text-[color:var(--ink-muted)]">
            Talk to George
          </p>
          <h2 className="mt-4 font-display text-4xl font-medium leading-[1.04] tracking-tight text-[color:var(--ink-strong)] md:text-5xl">
            No forms that{" "}
            <span className="italic text-[color:var(--accent-deep)]">go nowhere</span>.
          </h2>
          <p className="mt-6 font-body text-base leading-relaxed text-[color:var(--ink-muted)]">
            Call, text, or email and you&apos;ll hear back from the person who runs
            your job. Site visits across Toronto + the GTA are free, no obligation.
          </p>

          <dl className="mt-10 space-y-6 font-body text-sm">
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-[0.2em] text-[color:var(--ink-faint)]">
                Phone
              </dt>
              <dd className="mt-1.5 text-lg text-[color:var(--ink-strong)]">
                <a href="tel:416-268-1378" className="hover:text-[color:var(--accent-deep)]">
                  416-268-1378
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-[0.2em] text-[color:var(--ink-faint)]">
                Email
              </dt>
              <dd className="mt-1.5 break-all text-base text-[color:var(--ink-strong)]">
                <a
                  href="mailto:georgewedderburn.george@gmail.com"
                  className="hover:text-[color:var(--accent-deep)]"
                >
                  georgewedderburn.george@gmail.com
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-[0.2em] text-[color:var(--ink-faint)]">
                Service area
              </dt>
              <dd className="mt-1.5 text-base text-[color:var(--ink-muted)]">
                Toronto + the GTA: Etobicoke, Mississauga, Brampton, Vaughan, Scarborough
              </dd>
            </div>
          </dl>
        </div>

        <form
          onSubmit={onSubmit}
          className="grid gap-5 rounded-3xl border border-[color:var(--divider-strong)] bg-[var(--surface-deep)] p-8 md:col-span-7 md:p-10"
        >
          {/* Honeypot */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden
          />
          <div className="grid gap-5 md:grid-cols-2">
            <label className="grid gap-2 font-body text-sm">
              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[color:var(--ink-muted)]">
                Name
              </span>
              <input
                required
                name="name"
                className="rounded-md border border-[color:var(--divider-strong)] bg-[var(--surface)] px-4 py-3 text-[color:var(--ink-strong)] outline-none transition focus:border-[color:var(--accent-primary)]"
              />
            </label>
            <label className="grid gap-2 font-body text-sm">
              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[color:var(--ink-muted)]">
                Phone
              </span>
              <input
                name="phone"
                type="tel"
                className="rounded-md border border-[color:var(--divider-strong)] bg-[var(--surface)] px-4 py-3 text-[color:var(--ink-strong)] outline-none transition focus:border-[color:var(--accent-primary)]"
              />
            </label>
          </div>
          <label className="grid gap-2 font-body text-sm">
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[color:var(--ink-muted)]">
              Email
            </span>
            <input
              required
              type="email"
              name="email"
              className="rounded-md border border-[color:var(--divider-strong)] bg-[var(--surface)] px-4 py-3 text-[color:var(--ink-strong)] outline-none transition focus:border-[color:var(--accent-primary)]"
            />
          </label>
          <label className="grid gap-2 font-body text-sm">
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[color:var(--ink-muted)]">
              What are you building?
            </span>
            <textarea
              required
              name="message"
              rows={5}
              placeholder="Bathroom reno, deck addition, full home flip — tell us the project, the address, and a target timeline."
              className="rounded-md border border-[color:var(--divider-strong)] bg-[var(--surface)] px-4 py-3 text-[color:var(--ink-strong)] outline-none transition placeholder:text-[color:var(--ink-faint)] focus:border-[color:var(--accent-primary)]"
            />
          </label>
          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-2 inline-flex items-center justify-center rounded-full bg-[color:var(--ink-strong)] px-7 py-3.5 font-body text-sm font-medium text-[var(--surface)] transition hover:bg-[color:var(--accent-deep)] disabled:opacity-50"
          >
            {status === "sending" ? "Sending..." : "Send message"}
          </button>
          {status === "ok" && (
            <p className="font-body text-sm text-[color:var(--accent-deep)]">
              Thanks — we&apos;ll be in touch within one business day.
            </p>
          )}
          {status === "error" && (
            <p className="font-body text-sm text-red-700">
              Something went wrong. Please call 416-268-1378 or email us directly.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
