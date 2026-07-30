import { SectionEyebrow } from "@/components/SectionEyebrow";

const contrast = [
  {
    icon: "🕰️",
    banks: "Retrospective credit scoring — your past history defines your future",
    antarious: "Prospective scoring — we assess where your business is going, not where it's been",
  },
  {
    icon: "📋",
    banks: "Weeks or months of manual review before you hear back",
    antarious: "Fast evaluation based on live business data from Antarious AI",
  },
  {
    icon: "🔒",
    banks: "Heavy collateral — property or assets locked up as security",
    antarious: "Collateral-free funding based on your business potential and operating activity",
  },
  {
    icon: "❓",
    banks: "No score if you've never borrowed — credit invisible from day one",
    antarious: "A funding profile from day one — built as you run your business",
  },
];

export function BanksContrast() {
  return (
    <section className="relative overflow-hidden bg-page px-5 py-16 sm:px-8 sm:py-20">
      <div className="section-glow pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow>Antarious vs. traditional finance</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Traditional finance is holding{" "}
            <span className="text-gradient-cyan">you back</span>
          </h2>
          <p className="mt-4 text-lg text-muted">
            Banks look backward. Antarious Finance looks forward — built for the modern
            small business, not the old banking playbook.
          </p>
        </div>

        <div className="contrast-dark-card relative mt-12 overflow-hidden rounded-3xl bg-gradient-to-br from-sidebar via-[#0f1e30] to-[#0a1628]">
          <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-pink/25 blur-3xl" />
          <div className="pointer-events-none absolute -right-24 top-1/3 h-64 w-64 rounded-full bg-cyan/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 left-1/3 h-48 w-48 rounded-full bg-green/15 blur-3xl" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/60 to-transparent" />

          <div className="relative grid grid-cols-2 border-b border-white/10">
            <div className="flex items-center justify-center border-r border-white/10 px-4 py-5 sm:px-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm font-bold text-white/55 ring-1 ring-white/10">
                <span className="text-base" aria-hidden>🏦</span>
                Traditional finance
              </span>
            </div>
            <div className="contrast-win-header flex items-center justify-center px-4 py-5 sm:px-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-cyan/15 px-4 py-2 text-sm font-bold text-cyan ring-1 ring-cyan/30">
                <span className="text-base" aria-hidden>✨</span>
                Antarious Finance
              </span>
            </div>
          </div>

          {contrast.map((row, i) => (
            <div
              key={row.banks}
              className={`group relative grid grid-cols-2 transition-colors ${i < contrast.length - 1 ? "border-b border-white/8" : ""}`}
            >
              <div className="flex items-start gap-3 border-r border-white/8 px-4 py-5 transition-colors group-hover:bg-white/[0.02] sm:gap-4 sm:px-8 sm:py-6">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-lg ring-1 ring-red-400/25 sm:h-11 sm:w-11"
                  aria-hidden
                >
                  {row.icon}
                </span>
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-red-400/80">
                    Traditional
                  </span>
                  <p className="mt-1 text-sm leading-relaxed text-white/50 line-through decoration-red-400/30 decoration-1">
                    {row.banks}
                  </p>
                </div>
              </div>
              <div className="contrast-win-col flex items-start gap-3 px-4 py-5 transition-colors group-hover:bg-cyan/[0.06] sm:gap-4 sm:px-8 sm:py-6">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan/25 to-green/20 text-base font-bold text-green ring-1 ring-cyan/30 sm:h-11 sm:w-11"
                  aria-hidden
                >
                  ✓
                </span>
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-cyan">
                    Antarious
                  </span>
                  <p className="mt-1 text-sm font-semibold leading-relaxed text-white">
                    {row.antarious}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
