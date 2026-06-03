const features = [
  {
    icon: "📋",
    title: "Unified timeline",
    description:
      "Milestones, inspections, and delivery dates in one living schedule — with role-based visibility so everyone sees what matters to them.",
  },
  {
    icon: "💰",
    title: "Shared billing hub",
    description:
      "Track estimates, change orders, invoices, and payments across every vendor. Know what's approved, outstanding, and overdue at a glance.",
  },
  {
    icon: "💬",
    title: "Context-rich communication",
    description:
      "Discussions tied to rooms, phases, and line items — not lost in a 47-message group chat from three weeks ago.",
  },
  {
    icon: "👥",
    title: "Multi-stakeholder permissions",
    description:
      "Architects, designers, contractors, homeowners, and suppliers each get the right view — nothing more, nothing less.",
  },
  {
    icon: "📎",
    title: "Document vault",
    description:
      "Plans, permits, specs, and receipts organized by project phase. Always the latest version, always findable.",
  },
  {
    icon: "🔔",
    title: "Proactive alerts",
    description:
      "Get notified when a payment is due, a decision is needed, or a dependency blocks the next phase.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-widest text-sage uppercase">Features</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            Everything your remodel team needs — in one place
          </h2>
          <p className="mt-4 text-lg text-stone">
            Gruha is the layer between chaos and completion. Built for how construction projects
            actually run.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="group rounded-2xl border border-sand bg-cream p-8 transition-all hover:border-sage/30 hover:shadow-lg"
            >
              <span className="text-2xl" role="img" aria-hidden>
                {feature.icon}
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-charcoal group-hover:text-sage-dark">
                {feature.title}
              </h3>
              <p className="mt-3 leading-relaxed text-stone">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
