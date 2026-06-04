import { SectionLabel } from "@/components/ui/SectionLabel";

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
    <section id="how-it-works" className="texture-grain section-void">
      <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
        <SectionLabel fig="§ 04" onDark>
          Process
        </SectionLabel>
        <h2 className="mt-6 max-w-2xl font-display text-3xl leading-tight text-linen md:text-[2.75rem]">
          From scattered to structured in three phases
        </h2>

        <ol className="mt-14 grid border-2 border-linen/20 md:grid-cols-3">
          {steps.map((item) => (
            <li
              key={item.step}
              className="border-b-2 border-linen/20 p-8 last:border-b-0 md:border-b-0 md:border-r-2 md:last:border-r-0 md:p-10"
            >
              <span className="label-mono text-saffron">PHASE {item.step}</span>
              <h3 className="mt-4 font-display text-xl text-linen">{item.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-linen/55">{item.description}</p>
            </li>
          ))}
        </ol>

        {/* Working drawing preview */}
        <div className="mt-16 border-[3px] border-linen/25 bg-linen/[0.03]">
          <div className="grid-blueprint grid-blueprint-dots border-b-[3px] border-linen/25 p-6 md:p-8">
            <p className="label-mono text-center text-linen/50">WORKING PREVIEW — NOT FOR CONSTRUCTION</p>
          </div>
          <div className="grid md:grid-cols-3">
            <MockPanel
              sheet="S-01"
              title="Timeline"
              items={["Demo complete", "Permit submitted", "Cabinets ordered"]}
            />
            <MockPanel
              sheet="S-02"
              title="Bills"
              items={["$12,400 — Electrical", "$3,200 — Tile (due Fri)", "$890 — Permit fee"]}
            />
            <MockPanel
              sheet="S-03"
              title="Updates"
              items={[
                "GC: Framing on track",
                "Designer: Final backsplash pick",
                "Supplier: Delivery Jun 12",
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function MockPanel({
  sheet,
  title,
  items,
}: {
  sheet: string;
  title: string;
  items: string[];
}) {
  return (
    <div className="border-t-2 border-linen/15 p-6 md:border-t-0 md:border-r-2 md:last:border-r-0 md:p-8">
      <div className="flex items-baseline justify-between gap-2">
        <h4 className="label-mono text-linen/70">{title}</h4>
        <span className="label-mono text-[0.625rem] text-linen/35">{sheet}</span>
      </div>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 font-mono text-xs text-linen/75">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-saffron" aria-hidden />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
