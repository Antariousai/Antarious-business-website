const stats = [
  {
    value: "100%",
    label: "Collateral-free",
    sub: "No assets locked up",
    tint: "card-tint-green",
    bar: "from-green-hot/70 via-green/40 to-transparent",
    accent: "text-green",
  },
  {
    value: "Live",
    label: "Prospective scoring",
    sub: "Forward-looking data",
    tint: "card-tint-cyan",
    bar: "from-cyan-bright/70 via-cyan/40 to-transparent",
    accent: "text-cyan-bright",
  },
  {
    value: "Auto",
    label: "AI scoring",
    sub: "Built from live business data",
    tint: "card-tint-orange",
    bar: "from-orange-hot/70 via-orange/40 to-transparent",
    accent: "text-orange",
  },
  {
    value: "Day 1",
    label: "Funding profile",
    sub: "No credit history needed",
    tint: "card-tint-pink",
    bar: "from-pink-hot/70 via-pink/40 to-transparent",
    accent: "text-pink-hot",
  },
];

export function FundingStats() {
  return (
    <section className="site-section-compact border-b border-black/5 bg-page">
      <div className="section-glow pointer-events-none absolute inset-0" />
      <div className="site-container grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={`group card-shadow relative overflow-hidden rounded-2xl border p-4 text-center transition-all duration-300 hover:-translate-y-1 sm:p-5 ${stat.tint}`}
          >
            <div
              className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${stat.bar}`}
              aria-hidden
            />
            <p className={`text-2xl font-extrabold tracking-tight sm:text-3xl ${stat.accent}`}>
              {stat.value}
            </p>
            <p className="mt-1 text-xs font-bold text-ink sm:text-sm">{stat.label}</p>
            <p className="mt-0.5 text-[10px] text-muted sm:text-xs">{stat.sub}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
