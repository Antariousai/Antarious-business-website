import { FinanceCta } from "@/components/FinanceCta";
import { ScoreCard } from "@/components/funding/ScoreCard";
export function FundingHero() {
  return (
    <section
      id="hero"
      data-hero-theme="dark"
      className="relative overflow-hidden bg-sidebar pb-0 pt-[max(3.75rem,calc(env(safe-area-inset-top)+3rem))] sm:pt-24"
    >
      <div className="hero-glow pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-40 top-32 h-80 w-80 rounded-full bg-pink/18 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-cyan/18 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-green/10 blur-3xl" />

      <div className="relative site-container pb-8 pt-4 sm:pb-16 sm:pt-10 lg:pb-20">
        <div className="grid items-center gap-6 md:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] md:gap-6 lg:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] lg:gap-8 xl:gap-10">
          <div className="order-2 text-center md:order-1 md:text-left">
            <p className="mb-3 inline-block rounded-full border border-green/30 bg-gradient-to-r from-green/15 to-cyan/10 px-3 py-1 text-xs font-semibold text-green sm:mb-4 sm:px-4 sm:py-1.5 sm:text-sm">
              Collateral-free · Forward-looking
            </p>

            <h1 className="text-[1.625rem] font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Smart finance for businesses going{" "}
              <span className="text-gradient-cyan">somewhere.</span>
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-white/65 sm:mt-5 sm:text-lg md:mx-0">
              Run your business in Antarious AI. Your funding profile builds from live sales,
              cash flow, and growth — not old bank history or pledged assets.
            </p>

            <div className="mt-6 flex flex-col items-stretch gap-2.5 sm:mt-7 sm:flex-row sm:items-center sm:justify-center md:justify-start">
              <FinanceCta className="w-full px-6 py-3.5 sm:w-auto sm:px-8">
                Get funded →
              </FinanceCta>
              <a
                href="#how-it-works"
                className="inline-flex w-full items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10 sm:w-auto sm:px-8"
              >
                See how it works
              </a>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="hero-showcase-glow pointer-events-none absolute inset-0 max-md:hidden" />
            <div className="animate-float relative mx-auto max-w-sm md:max-w-none">
              <ScoreCard />
            </div>
          </div>
        </div>
      </div>

      <div className="funding-hero-wave relative hidden h-16 bg-page sm:block">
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
