import { SpecCallout } from "@/components/ui/SpecCallout";

export function Hero() {
  return (
    <section className="texture-grain section-void relative overflow-hidden border-b-[4px] border-linen/15">
      <div className="grid-blueprint absolute inset-0 opacity-[0.07]" aria-hidden />
      <div className="grid-blueprint-dots absolute inset-0 opacity-[0.12]" aria-hidden />

      {/* Rotated watermark stamp */}
      <div
        className="pointer-events-none absolute -right-[8%] top-[12%] select-none md:-right-[4%] md:top-[8%]"
        aria-hidden
      >
        <span
          className="watermark-gruha block -rotate-[12deg]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          గృహ
        </span>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-32 pb-16 md:px-8 md:pt-40 md:pb-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Asymmetric main column */}
          <div className="lg:col-span-7">
            <p className="label-mono mb-6 text-saffron">
              <span className="text-linen/40">DWG-001</span>
              <span className="mx-3 text-linen/20">/</span>
              గృహ · HOME · SOURCE OF TRUTH
            </p>

            <h1 className="font-display text-[2.75rem] leading-[1.02] font-normal tracking-tight text-linen md:text-6xl lg:text-[4.25rem]">
              The shared operating system for your remodel
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-linen/65 md:text-xl">
              Bills, timelines, and communication between every stakeholder — architect, designer,
              contractor, homeowner, suppliers — documented with the precision of a working drawing.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-start">
              <a href="#waitlist" className="btn btn-primary">
                Request access
              </a>
              <a href="#how-it-works" className="btn btn-secondary text-linen">
                View process →
              </a>
            </div>
          </div>

          {/* Spec callouts — drawing margin */}
          <div className="flex flex-col justify-end gap-10 border-t-[3px] border-linen/15 pt-10 lg:col-span-5 lg:border-t-0 lg:border-l-[3px] lg:pt-0 lg:pl-10 lg:pt-4">
            <SpecCallout fig="FIG. A" value="5+" label="Stakeholder roles in sync" />
            <SpecCallout fig="FIG. B" value="1" label="Timeline everyone trusts" large />
            <SpecCallout fig="FIG. C" value="0" label="Lost invoices or missed updates" />
          </div>
        </div>

        {/* Drawing sheet footer strip */}
        <div className="label-mono mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-linen/15 pt-4 text-[0.625rem] text-linen/35">
          <span>GRUHA / REMODEL COORDINATION SYSTEM</span>
          <span>SCALE: 1:1 · SHEET 01 OF 07</span>
          <span>REV. 2026</span>
        </div>
      </div>
    </section>
  );
}
