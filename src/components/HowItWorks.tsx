const steps = [
  {
    step: "01",
    title: "Create your project",
    description: "Set up your remodel with address, scope, budget range, and key dates.",
  },
  {
    step: "02",
    title: "Invite your team",
    description:
      "Add architects, designers, contractors, and suppliers — each with role-appropriate access.",
  },
  {
    step: "03",
    title: "Run from one hub",
    description:
      "Manage timeline, bills, and conversations in Gruha. Everyone stays in sync, automatically.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-widest text-sage uppercase">How it works</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            From scattered to structured in three steps
          </h2>
        </div>

        <ol className="mt-14 grid gap-8 md:grid-cols-3">
          {steps.map((item, index) => (
            <li key={item.step} className="relative">
              {index < steps.length - 1 && (
                <div
                  className="absolute top-8 left-full hidden h-px w-full bg-sand md:block"
                  aria-hidden
                />
              )}
              <div className="rounded-2xl border border-sand bg-cream p-8">
                <span className="font-serif text-4xl font-semibold text-terracotta/30">
                  {item.step}
                </span>
                <h3 className="mt-4 font-serif text-xl font-semibold text-charcoal">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-stone">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-16 overflow-hidden rounded-3xl border border-sand bg-sand/40 p-1">
          <div className="grid-blueprint rounded-[22px] bg-cream p-8 md:p-12">
            <p className="text-center text-sm font-medium text-sage uppercase tracking-widest">
              Preview
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <MockPanel title="Timeline" items={["Demo complete", "Permit submitted", "Cabinets ordered"]} />
              <MockPanel title="Bills" items={["$12,400 — Electrical", "$3,200 — Tile (due Fri)", "$890 — Permit fee"]} />
              <MockPanel title="Updates" items={["GC: Framing on track", "Designer: Final backsplash pick", "Supplier: Delivery Jun 12"]} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MockPanel({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-xl border border-sand bg-cream p-5 shadow-sm">
      <h4 className="text-xs font-semibold tracking-wider text-stone uppercase">{title}</h4>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-charcoal">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
