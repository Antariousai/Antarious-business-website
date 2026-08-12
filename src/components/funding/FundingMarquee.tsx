const items = [
  "Collateral-Free",
  "Working Capital",
  "Invoice Financing",
  "Growth Capital",
  "Prospective Scoring",
  "Live Business Data",
  "Fast Decisions",
  "Auto AI Scoring",
];

export function FundingMarquee() {
  const track = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-black/5 bg-sidebar py-3.5">
      <div className="animate-ticker flex w-max gap-8">
        {track.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex shrink-0 items-center gap-8 text-sm font-semibold text-white/50"
          >
            {item}
            <span className="h-1.5 w-1.5 rounded-full bg-cyan/60" aria-hidden />
          </span>
        ))}
      </div>
    </div>
  );
}
