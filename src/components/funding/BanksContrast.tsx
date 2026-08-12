import { SectionEyebrow } from "@/components/SectionEyebrow";

const contrast = [
  {
    icon: "🕰️",
    banks: "Judges you on old credit history",
    antarious: "Scores where your business is going — live data from Antarious AI",
  },
  {
    icon: "🔒",
    banks: "Needs property or assets as collateral",
    antarious: "Collateral-free — based on your operating activity",
  },
  {
    icon: "❓",
    banks: "No score if you've never borrowed before",
    antarious: "A funding profile from day one as you run the business",
  },
];

export function BanksContrast() {
  return (
    <section className="site-section bg-page">
      <div className="section-glow pointer-events-none absolute inset-0" />
      <div className="site-container">
        <div className="site-heading">
          <SectionEyebrow>Why Antarious Finance</SectionEyebrow>
          <h2 className="mt-3 text-[1.625rem] font-extrabold tracking-tight text-ink sm:text-4xl">
            Banks look backward.{" "}
            <span className="text-gradient-cyan">We look forward.</span>
          </h2>
          <p className="mt-3 text-[0.9375rem] text-muted sm:text-lg">
            Built for small businesses that banks overlook — not the old lending playbook.
          </p>
        </div>

        <div className="contrast-dark-card relative mt-8 overflow-hidden rounded-2xl bg-gradient-to-br from-sidebar via-[#0f1e30] to-[#0a1628] sm:mt-10 sm:rounded-3xl">
          <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-pink/25 blur-3xl" />
          <div className="pointer-events-none absolute -right-24 top-1/3 h-64 w-64 rounded-full bg-cyan/20 blur-3xl" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/60 to-transparent" />

          <div className="relative grid grid-cols-1 border-b border-white/10 sm:grid-cols-2">
            <div className="flex items-center justify-center border-b border-white/10 px-4 py-3.5 sm:border-b-0 sm:border-r sm:px-8 sm:py-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 text-xs font-bold text-white/55 ring-1 ring-white/10 sm:text-sm">
                <span aria-hidden>🏦</span>
                Traditional finance
              </span>
            </div>
            <div className="contrast-win-header flex items-center justify-center px-4 py-3.5 sm:px-8 sm:py-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-cyan/15 px-3 py-1.5 text-xs font-bold text-cyan ring-1 ring-cyan/30 sm:text-sm">
                <span aria-hidden>✨</span>
                Antarious Finance
              </span>
            </div>
          </div>

          {contrast.map((row, i) => (
            <div
              key={row.banks}
              className={`group relative grid grid-cols-1 transition-colors sm:grid-cols-2 ${i < contrast.length - 1 ? "border-b border-white/8" : ""}`}
            >
              <div className="flex items-start gap-3 border-b border-white/8 px-4 py-3.5 transition-colors group-hover:bg-white/[0.02] sm:border-b-0 sm:border-r sm:gap-4 sm:px-8 sm:py-5">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-base ring-1 ring-red-400/25 sm:h-10 sm:w-10"
                  aria-hidden
                >
                  {row.icon}
                </span>
                <p className="min-w-0 pt-1 text-sm leading-relaxed text-white/50 line-through decoration-red-400/30 decoration-1">
                  {row.banks}
                </p>
              </div>
              <div className="contrast-win-col flex items-start gap-3 px-4 py-3.5 transition-colors group-hover:bg-cyan/[0.06] sm:gap-4 sm:px-8 sm:py-5">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan/25 to-green/20 text-sm font-bold text-green ring-1 ring-cyan/30 sm:h-10 sm:w-10"
                  aria-hidden
                >
                  ✓
                </span>
                <p className="min-w-0 pt-1 text-sm font-semibold leading-relaxed text-white">
                  {row.antarious}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
