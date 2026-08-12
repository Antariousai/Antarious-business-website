const features = [
  {
    title: "AI-built campaigns",
    description:
      "Tell Freya the basics — she builds audience, creative, budget, and schedule. Spring Bloom Sale reached 6,800 people and generated 18 leads.",
  },
  {
    title: "Freya-found leads",
    description:
      "Freya watches LinkedIn, Instagram, and your inbox for people who might buy — then adds them to your pipeline with context.",
  },
  {
    title: "CRM & deal pipeline",
    description:
      "Companies, contacts, deals, and activities in one kanban. Brooks Law standing breakfast: $2,400 deal at Qualified stage.",
  },
  {
    title: "Drafts ready for approval",
    description:
      "Every post, reply, invoice, and campaign ships only after you approve. Freya runs the day-to-day. You stay in control.",
  },
  {
    title: "Multi-channel inbox",
    description:
      "Facebook, Instagram, WhatsApp, Messenger, LinkedIn — Freya drafts every reply. Priya's wedding inquiry? Draft ready.",
  },
  {
    title: "Money on autopilot",
    description:
      "Freya drafts invoices from deals, chases $840 in overdue payments, matches bank transactions, and flags bills due.",
  },
  {
    title: "Ideas & trend radar",
    description:
      "Wedding dessert tables up 34%. GF searches up 28%. Freya spots what your market wants before you have to guess.",
  },
  {
    title: "Templates that compound",
    description:
      "Save the post formulas that work. Product Spotlight used 12×. Behind the Scenes used 15×. Freya reuses what wins.",
  },
];

export function Features() {
  return (
    <section id="features" className="bg-page px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-end gap-8 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-cyan-bright">
              Why businesses switch
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Replace your fragmented stack with{" "}
              <span className="text-gradient-cyan">one intelligent layer.</span>
            </h2>
          </div>
          <p className="text-muted">
            Your GTM stack has too many tools that don&apos;t talk to each other.
            Antarious connects campaigns, leads, CRM, messages, posts, and money
            — with Freya running it all.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="card-shadow rounded-2xl border border-black/5 bg-white p-6 transition-transform hover:-translate-y-0.5"
            >
              <h3 className="font-bold text-ink">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
