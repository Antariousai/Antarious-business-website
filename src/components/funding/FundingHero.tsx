import { FinanceCta } from "@/components/FinanceCta";
import { ScoreCard } from "@/components/funding/ScoreCard";

export function FundingHero() {
  return (
    <section id="hero" data-hero-theme="dark" className="relative overflow-hidden bg-sidebar pb-0 pt-20 sm:pt-24">
      <div className="hero-glow pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-40 top-32 h-80 w-80 rounded-full bg-pink/18 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-cyan/18 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-green/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-10 lg:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="text-center lg:text-left">
            <p className="mb-4 inline-block rounded-full border border-green/30 bg-gradient-to-r from-green/15 to-cyan/10 px-4 py-1.5 text-sm font-semibold text-green">
              Collateral-free · Forward-looking
            </p>

            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
              Smart finance for businesses going{" "}
              <span className="text-gradient-cyan">somewhere.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg lg:mx-0">
              Traditional finance looks at your past. Antarious Finance looks at where
              you&apos;re going — collateral-free funding based on your live business
              activity, not old credit history.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
              <FinanceCta className="w-full px-8 py-3.5 sm:w-auto">
                Get funded →
              </FinanceCta>
              <a
                href="#how-it-works"
                className="inline-flex w-full items-center justify-center rounded-full border border-white/15 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10 sm:w-auto"
              >
                See how it works
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3 lg:justify-start">
              {[
                { step: "Run your business", color: "text-cyan", border: "border-cyan/30", bg: "from-cyan/15 to-cyan/5" },
                { step: "Score builds", color: "text-orange", border: "border-orange/30", bg: "from-orange/15 to-orange/5" },
                { step: "Get funded", color: "text-green", border: "border-green/30", bg: "from-green/15 to-green/5" },
              ].map((item, i) => (
                <span key={item.step} className="flex items-center gap-2 sm:gap-3">
                  <span
                    className={`rounded-full border bg-gradient-to-r px-3 py-1.5 text-xs font-semibold sm:text-sm ${item.border} ${item.bg} ${item.color}`}
                  >
                    {item.step}
                  </span>
                  {i < 2 && <span className="text-white/25">→</span>}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="hero-showcase-glow pointer-events-none absolute inset-0" />
            <div className="animate-float relative">
              <ScoreCard />
            </div>
          </div>
        </div>
      </div>

      <div className="relative h-16 bg-page">
        <svg
          className="absolute -top-px w-full text-page"
          viewBox="0 0 1440 64"
          fill="currentColor"
          preserveAspectRatio="none"
        >
          <path d="M0,32 C360,64 1080,0 1440,32 L1440,64 L0,64 Z" />
        </svg>
      </div>
    </section>
  );
}
