const roles = [
  {
    role: "Homeowner",
    benefit: "Full visibility into budget, schedule, and decisions — without chasing updates.",
  },
  {
    role: "Architect",
    benefit: "Share drawings and design revisions with clear approval trails.",
  },
  {
    role: "Designer",
    benefit: "Coordinate finishes, fixtures, and selections tied to specific rooms and phases.",
  },
  {
    role: "General contractor",
    benefit: "Run subs, schedules, and change orders from a single command center.",
  },
  {
    role: "Suppliers",
    benefit: "See delivery windows and PO status without a dozen follow-up calls.",
  },
];

export function Stakeholders() {
  return (
    <section id="stakeholders" className="bg-charcoal py-20 text-cream md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold tracking-widest text-terracotta uppercase">
              Who it&apos;s for
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight md:text-4xl">
              Built for every seat at the table
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-sand">
              A remodel isn&apos;t a solo project. Gruha gives each stakeholder a tailored workspace
              while keeping everyone aligned on the same source of truth.
            </p>
            <p className="mt-6 font-serif text-lg italic text-sand/80">
              &ldquo;Gruha&rdquo; means home in Telugu and Kannada — because your project deserves
              the same care as the space you&apos;re building.
            </p>
          </div>

          <ul className="space-y-4">
            {roles.map((item) => (
              <li
                key={item.role}
                className="rounded-2xl border border-stone/30 bg-ink/50 p-6 transition-colors hover:border-terracotta/40"
              >
                <h3 className="font-serif text-lg font-semibold text-terracotta">{item.role}</h3>
                <p className="mt-2 text-sand/90">{item.benefit}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
