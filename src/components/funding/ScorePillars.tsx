import { SectionEyebrow } from "@/components/SectionEyebrow";
import { FundingProfileStrip } from "@/components/funding/FundingProfileStrip";
import { fundingPillars } from "@/data/fundingProfile";

const pillarSummaries: Record<string, string> = {
  "Sales momentum": "Live orders and revenue",
  "Cash flow capacity": "Operating surplus from real cash flow",
  "Growth trajectory": "New customers and rising sales",
  "Operational strength": "Fulfilling orders and keeping customers happy",
  "Business activity": "Consistent use of Antarious AI",
  "Payment discipline": "On-time invoices and low overdue balances",
};

export function ScorePillars() {
  return (
    <section id="scoring" className="site-section bg-page">
      <div className="section-glow pointer-events-none absolute inset-0" />
      <div className="site-container">
        <div className="site-heading">
          <SectionEyebrow>Your funding profile</SectionEyebrow>
          <h2 className="mt-3 text-[1.625rem] font-extrabold tracking-tight text-ink sm:text-4xl">
            Built from live activity —{" "}
            <span className="text-gradient-cyan">not old credit files</span>
          </h2>
          <p className="mt-3 text-[0.9375rem] text-muted sm:text-lg">
            Six signals update as you run your business in Antarious AI.
          </p>
        </div>

        <div className="mt-8">
          <FundingProfileStrip />
        </div>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {fundingPillars.map((pillar) => {
            const pct = Math.round((pillar.value / pillar.max) * 100);
            return (
              <li
                key={pillar.title}
                className={`card-shadow flex items-start gap-3 rounded-2xl border border-black/8 p-4 dark:border-white/10 ${pillar.tint}`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg ${pillar.icon}`}
                  aria-hidden
                >
                  {pillar.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-ink">{pillar.title}</h3>
                    <span className="shrink-0 text-xs font-bold text-ink">{pct}%</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {pillarSummaries[pillar.title]}
                  </p>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
                    <div
                      className={`h-full rounded-full ${pillar.barColor}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
