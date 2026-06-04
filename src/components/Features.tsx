import { SectionLabel } from "@/components/ui/SectionLabel";

const features = [
  {
    code: "F-01",
    title: "Unified timeline",
    description:
      "Milestones, inspections, and delivery dates in one living schedule — with role-based visibility so everyone sees what matters to them.",
  },
  {
    code: "F-02",
    title: "Shared billing hub",
    description:
      "Track estimates, change orders, invoices, and payments across every vendor. Know what's approved, outstanding, and overdue at a glance.",
  },
  {
    code: "F-03",
    title: "Context-rich communication",
    description:
      "Discussions tied to rooms, phases, and line items — not lost in a 47-message group chat from three weeks ago.",
  },
  {
    code: "F-04",
    title: "Multi-stakeholder permissions",
    description:
      "Architects, designers, contractors, homeowners, and suppliers each get the right view — nothing more, nothing less.",
  },
  {
    code: "F-05",
    title: "Document vault",
    description:
      "Plans, permits, specs, and receipts organized by project phase. Always the latest revision, always findable.",
  },
  {
    code: "F-06",
    title: "Proactive alerts",
    description:
      "Notified when a payment is due, a decision is needed, or a dependency blocks the next phase.",
  },
];

export function Features() {
  return (
    <section id="features" className="texture-grain section-void border-b-[4px] border-linen/10">
      <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
        <div className="max-w-3xl">
          <SectionLabel fig="§ 02" onDark>
            Capabilities
          </SectionLabel>
          <h2 className="mt-6 font-display text-3xl leading-tight text-linen md:text-[2.75rem]">
            Everything your remodel team needs — specified in one document set
          </h2>
        </div>

        <div className="rule-thick-on-dark mt-14 opacity-20" />

        <div className="mt-0 grid sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <article
              key={feature.title}
              className={`group border border-linen/15 p-8 transition-colors hover:bg-linen/[0.03] md:p-10 ${
                i % 3 !== 2 ? "lg:border-r-0" : ""
              }`}
            >
              <span className="label-mono text-saffron">{feature.code}</span>
              <h3 className="mt-4 font-display text-xl text-linen group-hover:text-saffron">
                {feature.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-linen/55">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
