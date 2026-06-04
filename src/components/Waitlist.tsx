"use client";

import { FormEvent, useState } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionRule } from "@/components/ui/SectionRule";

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
    setStatus("success");
    setEmail("");
    setRole("");
  }

  return (
    <section id="waitlist" className="section-linen">
      <SectionRule />
      <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
        <div className="border-[3px] border-ink">
          <div className="grid md:grid-cols-2">
            <div className="border-b-[3px] border-ink p-8 md:border-b-0 md:border-r-[3px] md:p-12">
              <SectionLabel fig="§ 05">Waitlist</SectionLabel>
              <h2 className="mt-6 font-display text-3xl leading-tight text-ink md:text-4xl">
                Be first in line
              </h2>
              <p className="mt-4 leading-relaxed text-ink-muted">
                We&apos;re building Gruha with remodelers who&apos;ve lived the chaos. Join for early
                access and help shape the specification.
              </p>
              <p className="label-mono mt-8 text-xs text-ink-faint">
                SUBMISSION ID WILL BE ASSIGNED ON CONFIRM
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5 bg-void p-8 text-linen md:p-12">
              <div>
                <label htmlFor="email" className="label-mono mb-2 block text-linen/50">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="you@studio.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setStatus("idle");
                  }}
                  className="field border-linen/40 text-linen placeholder:text-linen/30"
                />
              </div>
              <div>
                <label htmlFor="role" className="label-mono mb-2 block text-linen/50">
                  Primary role
                </label>
                <select
                  id="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="field border-linen/40 text-linen [&>option]:bg-void [&>option]:text-linen"
                >
                  <option value="">SELECT ONE</option>
                  <option value="homeowner">Homeowner</option>
                  <option value="architect">Architect</option>
                  <option value="designer">Interior designer</option>
                  <option value="contractor">General contractor</option>
                  <option value="supplier">Supplier</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary mt-2 w-full sm:w-auto">
                Submit request
              </button>
              {status === "success" && (
                <p className="label-mono text-saffron" role="status">
                  ✓ RECORDED — WE WILL BE IN TOUCH
                </p>
              )}
              {status === "error" && (
                <p className="label-mono text-saffron" role="alert">
                  ✗ INVALID EMAIL — CHECK INPUT
                </p>
              )}
              <p className="label-mono text-[0.625rem] text-linen/35">NO SPAM · UNSUBSCRIBE ANYTIME</p>
            </form>
          </div>
        </div>
      </div>
      <SectionRule />
    </section>
  );
}
