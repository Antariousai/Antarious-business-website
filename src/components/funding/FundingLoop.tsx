const loop = [
  {
    step: "01",
    brand: "Antarious AI",
    title: "Run your business",
    description: "Freya handles marketing, sales, and money. Every sale and invoice feeds your live profile.",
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
    description: "Sales, cash flow, and growth form a forward-looking funding profile — updated as you operate.",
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
    title: "Get funded",
    description: "Working capital, invoice financing, or growth funding — when your profile is ready.",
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
      className="payoff-section site-section-payoff"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-cyan/15 blur-3xl" />
        <div className="absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-green/12 blur-3xl" />
        <div className="absolute inset-x-0 top-[18%] h-px bg-gradient-to-r from-transparent via-black/8 to-transparent dark:via-white/20" />
      </div>

      <div className="site-container">
        <div className="site-heading">
          <span className="inline-flex items-center gap-2 rounded-full border border-black/8 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-cyan-bright shadow-sm dark:border-white/15 dark:bg-white/10 dark:text-cyan dark:shadow-none">
            How it works
          </span>
          <h2 className="mt-5 text-[1.625rem] font-extrabold tracking-tight text-ink sm:text-4xl dark:text-white">
            Three steps to{" "}
            <span className="text-gradient-cyan">collateral-free funding</span>
          </h2>
          <p className="mt-3 text-[0.9375rem] text-muted sm:mt-4 sm:text-lg dark:text-white/65">
            Use Antarious AI as normal. Your funding profile builds itself — no forms, no collateral.
          </p>
        </div>

        <div className="relative mt-10 md:mt-14">
          <div className="grid gap-4 md:grid-cols-3 md:gap-4 lg:gap-5">
            {loop.map((item) => (
              <div key={item.brand} className="group relative">
                <div
                  className={`payoff-step-card relative h-full overflow-hidden rounded-2xl p-5 transition-all duration-300 group-hover:-translate-y-1 sm:p-6 ${item.glow}`}
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.bar}`}
                    aria-hidden
                  />
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full bg-black/5 text-xs font-bold text-ink ring-1 ring-black/8 sm:h-9 sm:w-9 dark:bg-white/10 dark:text-white dark:ring-white/10 ${item.ring}`}
                    >
                      {item.step}
                    </span>
                    <span className={`text-[10px] font-bold uppercase tracking-widest ${item.accent}`}>
                      {item.brand}
                    </span>
                  </div>
                  <div
                    className={`mt-4 flex h-12 w-12 items-center justify-center rounded-2xl text-xl ring-2 ring-black/8 transition-transform duration-300 group-hover:scale-105 dark:ring-white/10 sm:mt-5 sm:h-14 sm:w-14 sm:text-2xl ${item.icon}`}
                  >
                    {item.emoji}
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-ink dark:text-white sm:mt-5 sm:text-xl">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted dark:text-white/60">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
