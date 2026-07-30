const loop = [
  {
    step: "01",
    brand: "Antarious AI",
    title: "Run your business",
    description:
      "Freya handles marketing, sales, and money. Every order, sale, and customer interaction feeds your live business profile.",
    emoji: "✨",
    icon: "icon-pill-cyan",
    accent: "text-cyan",
    bar: "from-cyan/80 via-cyan/40 to-transparent",
    ring: "ring-cyan/30",
    glow: "group-hover:shadow-[0_16px_48px_rgba(56,189,248,0.2)]",
  },
  {
    step: "02",
    brand: "Funding profile",
    title: "Your score builds live",
    description:
      "Sales momentum, cash flow capacity, and growth trajectory form a prospective funding profile — updated as you operate.",
    emoji: "📈",
    icon: "icon-pill-orange",
    accent: "text-orange",
    bar: "from-orange-hot/80 via-orange/40 to-transparent",
    ring: "ring-orange/30",
    glow: "group-hover:shadow-[0_16px_48px_rgba(251,191,36,0.18)]",
  },
  {
    step: "03",
    brand: "Antarious Finance",
    title: "Access capital",
    description:
      "Working capital, invoice financing, or growth funding — sized to what your business can support and ready when you are.",
    emoji: "🏦",
    icon: "icon-pill-green",
    accent: "text-green",
    bar: "from-green-hot/80 via-green/40 to-transparent",
    ring: "ring-green/30",
    glow: "group-hover:shadow-[0_16px_48px_rgba(52,211,153,0.2)]",
  },
];

export function FundingLoop() {
  return (
    <section
      id="how-it-works"
      className="payoff-section relative overflow-hidden px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-cyan/15 blur-3xl" />
        <div className="absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-green/12 blur-3xl" />
        <div className="absolute inset-x-0 top-[18%] h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-cyan backdrop-blur-sm">
            The loop
          </span>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Run the business.{" "}
            <span className="text-gradient-cyan">Unlock the funding.</span>
          </h2>
          <p className="mt-4 text-lg text-white/65">
            Every sale, invoice, and customer interaction in Antarious AI strengthens your
            funding profile — automatically.
          </p>
        </div>

        <div className="relative mt-14 md:mt-16">
          <div
            className="payoff-connector pointer-events-none absolute top-14 right-[16.67%] left-[16.67%] hidden h-px md:block"
            aria-hidden
          />

          <div className="grid gap-6 md:grid-cols-3 md:gap-5">
            {loop.map((item, i) => (
              <div key={item.brand} className="group relative">
                {i < loop.length - 1 && (
                  <span
                    className="pointer-events-none absolute top-14 -right-3 z-10 hidden -translate-y-1/2 text-xl text-white/25 md:block"
                    aria-hidden
                  >
                    →
                  </span>
                )}
                <div
                  className={`payoff-step-card relative h-full overflow-hidden rounded-2xl p-6 transition-all duration-300 group-hover:-translate-y-1 sm:p-7 ${item.glow}`}
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.bar}`}
                    aria-hidden
                  />
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white ring-1 ${item.ring}`}
                    >
                      {item.step}
                    </span>
                    <span className={`text-[10px] font-bold uppercase tracking-widest ${item.accent}`}>
                      {item.brand}
                    </span>
                  </div>
                  <div
                    className={`mt-5 flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ring-2 ring-white/10 transition-transform duration-300 group-hover:scale-105 ${item.icon}`}
                  >
                    {item.emoji}
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
