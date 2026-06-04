import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionRule } from "@/components/ui/SectionRule";

const roles = [
  {
    code: "ROLE-A",
    role: "Homeowner",
    benefit: "Full visibility into budget, schedule, and decisions — without chasing updates.",
  },
  {
    code: "ROLE-B",
    role: "Architect",
    benefit: "Share drawings and design revisions with clear approval trails.",
  },
  {
    code: "ROLE-C",
    role: "Designer",
    benefit: "Coordinate finishes, fixtures, and selections tied to specific rooms and phases.",
  },
  {
    code: "ROLE-D",
    role: "General contractor",
    benefit: "Run subs, schedules, and change orders from a single command center.",
  },
  {
    code: "ROLE-E",
    role: "Suppliers",
    benefit: "See delivery windows and PO status without a dozen follow-up calls.",
  },
];

export function Stakeholders() {
  return (
    <section id="stakeholders" className="section-linen">
      <SectionRule />
      <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel fig="§ 03">Stakeholders</SectionLabel>
            <h2 className="mt-6 font-display text-3xl leading-tight text-ink md:text-[2.75rem]">
              Built for every seat at the table
            </h2>
            <p className="mt-6 leading-relaxed text-ink-muted">
              A remodel isn&apos;t a solo project. Gruha gives each party a tailored sheet while
              keeping everyone aligned on the same source of truth.
            </p>
            <blockquote className="mt-10 border-l-[4px] border-saffron pl-6 font-display text-xl text-ink">
              &ldquo;Gruha&rdquo; — home in Telugu and Kannada. Your project deserves the same care
              as the space you&apos;re building.
            </blockquote>
          </div>

          <ul className="lg:col-span-7">
            {roles.map((item, i) => (
              <li
                key={item.role}
                className="group grid grid-cols-[5rem_1fr] gap-4 border-t-2 border-ink py-6 md:grid-cols-[6rem_1fr] md:gap-8 md:py-8"
              >
                <span className="label-mono self-start pt-1 text-ink-faint">{item.code}</span>
                <div>
                  <h3 className="font-display text-xl text-ink transition-colors group-hover:text-saffron-dim">
                    {item.role}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.benefit}</p>
                </div>
                {i === roles.length - 1 && (
                  <div className="col-span-2 rule-thick mt-2" aria-hidden />
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <SectionRule />
    </section>
  );
}
