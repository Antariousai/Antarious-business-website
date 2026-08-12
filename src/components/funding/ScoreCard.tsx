import {
  FUNDING_SCORE,
  FUNDING_SCORE_MAX,
  FUNDING_STATUS,
  fundingBands,
  fundingPillars,
} from "@/data/fundingProfile";

function BandMeter({ dense = false }: { dense?: boolean }) {
  return (
    <div>
      <div className={`flex overflow-hidden rounded-full bg-black/5 ${dense ? "h-2" : "h-2.5"}`}>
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
  );
}

function PillarBar({ item }: { item: (typeof fundingPillars)[number] }) {
  const pct = Math.round((item.value / item.max) * 100);
  return (
    <div>
      <div className="mb-1 flex items-center justify-between gap-2 text-[11px]">
        <span className="font-medium text-ink">{item.title}</span>
        <span className="text-muted">
          {item.value}
          <span className="text-muted-light">/{item.max}</span>
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-black/5">
        <div className={`h-full rounded-full ${item.barColor}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function ScoreCardMobile() {
  return (
    <div className="card-shadow w-full max-w-sm overflow-hidden rounded-2xl border border-white/20 bg-white">
      <div className="bg-gradient-to-r from-cyan/10 via-green/10 to-orange/10 px-4 py-3.5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted">
              Your funding profile
            </p>
            <p className="mt-0.5 text-[11px] text-muted-light">Prospective · Live data</p>
          </div>
          <span className="rounded-full bg-green/15 px-2 py-0.5 text-[11px] font-bold text-green">
            {FUNDING_STATUS}
          </span>
        </div>
        <div className="mt-2.5 flex items-end gap-1.5">
          <span className="text-3xl font-extrabold tracking-tight text-ink">{FUNDING_SCORE}</span>
          <span className="mb-0.5 text-sm font-semibold text-muted">/ {FUNDING_SCORE_MAX}</span>
        </div>
      </div>

      <div className="px-4 py-2.5">
        <BandMeter dense />
      </div>

      <div className="space-y-2.5 border-t border-black/5 px-4 py-2.5">
        {fundingPillars.map((item) => (
          <PillarBar key={item.title} item={item} />
        ))}
      </div>

      <div className="border-t border-black/5 bg-green/5 px-4 py-2">
        <p className="text-[11px] font-semibold text-green">
          ✓ Eligible for collateral-free funding
        </p>
      </div>
    </div>
  );
}

export function ScoreCardDesktop() {
  return (
    <div className="card-shadow w-full max-w-md overflow-hidden rounded-2xl border border-white/20 bg-white xl:max-w-lg">
      <div className="bg-gradient-to-r from-cyan/10 via-green/10 to-orange/10 px-5 py-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted">
              Your funding profile
            </p>
            <p className="mt-0.5 text-xs text-muted-light">Prospective · Updated live</p>
          </div>
          <span className="rounded-full bg-green/15 px-2.5 py-1 text-xs font-bold text-green">
            {FUNDING_STATUS}
          </span>
        </div>
        <div className="mt-3 flex items-end gap-2">
          <span className="text-5xl font-extrabold tracking-tight text-ink">{FUNDING_SCORE}</span>
          <span className="mb-1 text-base font-semibold text-muted">/ {FUNDING_SCORE_MAX}</span>
        </div>
        <div className="mt-3">
          <BandMeter />
        </div>
      </div>

      <div className="space-y-2.5 px-5 py-4">
        {fundingPillars.map((item) => (
          <PillarBar key={item.title} item={item} />
        ))}
      </div>

      <div className="border-t border-black/5 bg-green/5 px-5 py-2.5">
        <p className="text-xs font-semibold text-green">
          ✓ Eligible for collateral-free funding via Antarious Finance
        </p>
      </div>
    </div>
  );
}

export function ScoreCard() {
  return (
    <>
      <div className="flex justify-center lg:hidden">
        <ScoreCardMobile />
      </div>
      <div className="hidden lg:flex lg:justify-end">
        <ScoreCardDesktop />
      </div>
    </>
  );
}
