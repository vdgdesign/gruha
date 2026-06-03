export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="grid-blueprint absolute inset-0 opacity-40" />
      <div className="absolute top-20 right-0 h-96 w-96 rounded-full bg-sage/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-terracotta/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6">
        <p className="animate-fade-up mb-4 inline-flex items-center gap-2 rounded-full border border-sand bg-cream/80 px-4 py-1.5 text-sm font-medium text-sage-dark">
          <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
          గృహ · Home · One source of truth
        </p>

        <h1 className="animate-fade-up animation-delay-100 max-w-4xl font-serif text-4xl leading-[1.1] font-semibold tracking-tight text-ink md:text-6xl lg:text-7xl">
          The shared operating system for your remodel
        </h1>

        <p className="animate-fade-up animation-delay-200 mt-6 max-w-2xl text-lg leading-relaxed text-stone md:text-xl">
          Gruha organizes bills, timelines, and communication between every stakeholder in your
          construction project — so nothing falls through the cracks.
        </p>

        <div className="animate-fade-up animation-delay-300 mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href="#waitlist"
            className="inline-flex items-center justify-center rounded-full bg-terracotta px-8 py-4 text-base font-semibold text-cream shadow-lg shadow-terracotta/20 transition-all hover:bg-terracotta-dark hover:shadow-terracotta/30"
          >
            Get early access
          </a>
          <a
            href="#how-it-works"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-sand bg-cream px-8 py-4 text-base font-semibold text-charcoal transition-colors hover:border-sage/40 hover:bg-sand/50"
          >
            See how it works
            <span aria-hidden>→</span>
          </a>
        </div>

        <div className="animate-fade-up animation-delay-400 mt-16 grid gap-4 sm:grid-cols-3">
          {[
            { value: "5+", label: "Stakeholder roles in sync" },
            { value: "1", label: "Timeline everyone trusts" },
            { value: "0", label: "Lost invoices or missed updates" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-sand bg-cream/60 p-6 backdrop-blur-sm"
            >
              <p className="font-serif text-3xl font-semibold text-terracotta">{stat.value}</p>
              <p className="mt-1 text-sm text-stone">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
