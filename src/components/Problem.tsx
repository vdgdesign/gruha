const pains = [
  {
    title: "Scattered threads",
    description:
      "Updates live in group texts, email chains, and voicemails. Nobody knows what's current.",
  },
  {
    title: "Bill chaos",
    description:
      "Invoices from contractors, suppliers, and subs pile up in inboxes with no shared ledger.",
  },
  {
    title: "Timeline drift",
    description:
      "Permits slip, materials delay, and the homeowner hears about it last — if at all.",
  },
];

export function Problem() {
  return (
    <section className="border-y border-sand bg-sand/30 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-widest text-terracotta uppercase">
            The problem
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            Remodels don&apos;t fail from lack of effort — they fail from lack of coordination
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pains.map((pain) => (
            <article
              key={pain.title}
              className="rounded-2xl border border-sand bg-cream p-8 transition-shadow hover:shadow-md"
            >
              <div className="mb-4 h-1 w-12 rounded-full bg-terracotta" />
              <h3 className="font-serif text-xl font-semibold text-charcoal">{pain.title}</h3>
              <p className="mt-3 leading-relaxed text-stone">{pain.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
