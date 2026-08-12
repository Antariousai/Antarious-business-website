export function WorkingCapitalMock() {
  return (
    <div className="funding-solution-mock mt-4 rounded-xl border border-black/8 bg-white p-3 shadow-sm dark:border-white/10 dark:bg-[#0a1018]">
      <div className="flex items-end justify-between gap-1.5 h-16">
        {[40, 65, 50, 80, 70, 95].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t-md bg-gradient-to-t from-cyan-bright to-cyan"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
      <p className="mt-2 text-[10px] font-semibold text-muted">Cash flow · trending up</p>
    </div>
  );
}

export function InvoiceMock() {
  return (
    <div className="funding-solution-mock relative mt-4 rounded-xl border border-black/8 bg-white p-3 shadow-sm dark:border-white/10 dark:bg-[#0a1018]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] text-muted-light">Invoice #1042</p>
          <p className="text-sm font-bold text-ink">$2,400</p>
        </div>
        <span className="rounded-full bg-green/15 px-2 py-0.5 text-[9px] font-bold text-green">
          Funded
        </span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-black/5">
        <div className="h-full w-full rounded-full bg-gradient-to-r from-orange to-green" />
      </div>
      <p className="mt-2 text-[10px] font-semibold text-muted">Instant cash · same day</p>
    </div>
  );
}

export function GrowthMock() {
  return (
    <div className="funding-solution-mock mt-4 rounded-xl border border-black/8 bg-white p-3 shadow-sm dark:border-white/10 dark:bg-[#0a1018]">
      <svg viewBox="0 0 120 48" className="h-12 w-full" aria-hidden>
        <polyline
          points="0,40 20,35 40,28 60,22 80,14 100,8 120,4"
          fill="none"
          stroke="#00d084"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polygon
          points="0,48 0,40 20,35 40,28 60,22 80,14 100,8 120,4 120,48"
          fill="url(#growthFill)"
        />
        <defs>
          <linearGradient id="growthFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(0,208,132,0.3)" />
            <stop offset="100%" stopColor="rgba(0,208,132,0)" />
          </linearGradient>
        </defs>
      </svg>
      <p className="mt-1 text-[10px] font-semibold text-muted">Revenue growth · +34%</p>
    </div>
  );
}
