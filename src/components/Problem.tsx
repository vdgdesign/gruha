import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionRule } from "@/components/ui/SectionRule";

const pains = [
  {
    ref: "NOTE 01",
    title: "Scattered threads",
    description:
      "Updates live in group texts, email chains, and voicemails. Nobody knows what's current.",
  },
  {
    ref: "NOTE 02",
    title: "Bill chaos",
    description:
      "Invoices from contractors, suppliers, and subs pile up in inboxes with no shared ledger.",
  },
  {
    ref: "NOTE 03",
    title: "Timeline drift",
    description:
      "Permits slip, materials delay, and the homeowner hears about it last — if at all.",
  },
];

export function Problem() {
  return (
    <section className="section-linen">
      <SectionRule />
      <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-end">
          <div>
            <SectionLabel fig="§ 01">The problem</SectionLabel>
            <h2 className="mt-6 font-display text-3xl leading-tight text-ink md:text-[2.75rem]">
              Remodels don&apos;t fail from lack of effort — they fail from lack of coordination
            </h2>
          </div>
          <p className="label-mono max-w-md text-sm leading-relaxed text-ink-muted">
            FIELD OBSERVATION / Most projects carry the same structural defects before ground is
            even broken. Communication debt compounds daily.
          </p>
        </div>

        <div className="rule-hairline mt-14" />

        <div className="mt-0 grid md:grid-cols-3">
          {pains.map((pain, i) => (
            <article
              key={pain.title}
              className={`panel-filled-linen border-t-0 border-r-0 p-8 md:p-10 ${
                i > 0 ? "md:border-l-2 md:border-l-ink" : ""
              } ${i < pains.length - 1 ? "border-b-2 md:border-b-2" : ""}`}
            >
              <span className="label-mono text-saffron-dim">{pain.ref}</span>
              <h3 className="mt-4 font-display text-2xl text-ink">{pain.title}</h3>
              <p className="mt-4 leading-relaxed text-ink-muted">{pain.description}</p>
            </article>
          ))}
        </div>
      </div>
      <SectionRule />
    </section>
  );
}
