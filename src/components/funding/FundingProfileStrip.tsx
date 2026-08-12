import {
  FUNDING_SCORE,
  FUNDING_SCORE_MAX,
  FUNDING_STATUS,
  fundingBands,
  fundingPillars,
} from "@/data/fundingProfile";

export function FundingProfileStrip() {
  return (
    <div className="card-shadow rounded-2xl border border-black/8 bg-white px-4 py-4 dark:border-white/10 dark:bg-[#121a26] sm:px-6 sm:py-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        {/* Score + status */}
        <div className="flex items-center gap-4 sm:gap-5">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan/15 to-green/15 sm:h-16 sm:w-16">
            <div className="text-center">
              <p className="text-lg font-extrabold leading-none text-ink sm:text-xl">{FUNDING_SCORE}</p>
              <p className="text-[8px] font-semibold text-muted-light sm:text-[9px]">/{FUNDING_SCORE_MAX}</p>
            </div>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted">
              Your funding profile
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-1.5 rounded-full bg-green/15 px-2.5 py-0.5 text-xs font-bold text-green">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green" />
                {FUNDING_STATUS}
              </span>
              <span className="text-xs text-muted-light">Prospective · Live data</span>
            </div>
            <p className="mt-1.5 text-xs font-semibold text-green">
              ✓ Eligible for collateral-free funding
            </p>
          </div>
        </div>

        {/* Band meter */}
        <div className="min-w-0 flex-1 lg:max-w-sm xl:max-w-md">
          <div className="flex h-2 overflow-hidden rounded-full bg-black/5">
            {fundingBands.map((band) => (
              <div
                key={band.label}
                className={`${band.color} ${band.active ? "opacity-100 ring-1 ring-white" : "opacity-35"}`}
                style={{ width: band.width }}
              />
            ))}
          </div>
          <div className="mt-1.5 flex justify-between text-[10px] text-muted-light">
            <span>Growing</span>
            <span className="font-semibold text-cyan-bright">{FUNDING_STATUS}</span>
            <span>Fundable</span>
          </div>
        </div>

        {/* Signal summary — links visually to pillar cards below */}
        <div className="flex flex-wrap gap-2 lg:justify-end">
          {fundingPillars.map((p) => {
            const pct = Math.round((p.value / p.max) * 100);
            return (
              <span
                key={p.shortLabel}
                className="inline-flex items-center gap-1.5 rounded-full border border-black/6 bg-page/60 px-2.5 py-1 text-[10px] font-semibold text-ink dark:border-white/10 dark:bg-white/5"
              >
                <span className={`h-1.5 w-1.5 rounded-full ${p.barColor}`} />
                {p.shortLabel}
                <span className="text-muted-light">{pct}%</span>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
