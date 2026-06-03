"use client";

import { FormEvent, useState } from "react";

export function Waitlist() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) {
      setStatus("error");
      return;
    }
    // Placeholder — wire to Formspree, Resend, or your API when ready
    setStatus("success");
    setEmail("");
    setRole("");
  }

  return (
    <section id="waitlist" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="overflow-hidden rounded-3xl bg-terracotta shadow-xl shadow-terracotta/25">
          <div className="grid gap-10 p-10 md:grid-cols-2 md:p-14 lg:p-16">
            <div className="text-cream">
              <h2 className="font-serif text-3xl font-semibold tracking-tight md:text-4xl">
                Be first in line
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-cream/90">
                We&apos;re building Gruha with remodelers who&apos;ve lived the chaos. Join the
                waitlist for early access and help shape the product.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label htmlFor="email" className="sr-only">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="you@email.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setStatus("idle");
                  }}
                  className="w-full rounded-xl border border-cream/20 bg-cream/10 px-4 py-3.5 text-cream placeholder:text-cream/50 focus:border-cream focus:ring-2 focus:ring-cream/30 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="role" className="sr-only">
                  Your role
                </label>
                <select
                  id="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full rounded-xl border border-cream/20 bg-cream/10 px-4 py-3.5 text-cream focus:border-cream focus:ring-2 focus:ring-cream/30 focus:outline-none [&>option]:text-charcoal"
                >
                  <option value="">I am a…</option>
                  <option value="homeowner">Homeowner</option>
                  <option value="architect">Architect</option>
                  <option value="designer">Interior designer</option>
                  <option value="contractor">General contractor</option>
                  <option value="supplier">Supplier</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <button
                type="submit"
                className="rounded-xl bg-cream px-6 py-3.5 text-base font-semibold text-terracotta transition-colors hover:bg-sand"
              >
                Join waitlist
              </button>
              {status === "success" && (
                <p className="text-sm text-cream/90" role="status">
                  You&apos;re on the list. We&apos;ll be in touch soon.
                </p>
              )}
              {status === "error" && (
                <p className="text-sm text-cream" role="alert">
                  Please enter a valid email.
                </p>
              )}
              <p className="text-xs text-cream/60">No spam. Unsubscribe anytime.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
