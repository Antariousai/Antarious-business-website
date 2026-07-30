import { SectionEyebrow } from "@/components/SectionEyebrow";
import { FundingProfileStrip } from "@/components/funding/FundingProfileStrip";
import { fundingPillars } from "@/data/fundingProfile";

export function ScorePillars() {
  return (
    <section id="scoring" className="relative overflow-hidden bg-page px-5 py-16 sm:px-8 sm:py-20">
      <div className="section-glow pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow>Prospective scoring</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            We look at where you&apos;re{" "}
            <span className="text-gradient-cyan">going — not where you&apos;ve been</span>
          </h2>
          <p className="mt-4 text-lg text-muted">
            Traditional finance is retrospective. Antarious Finance is prospective — your
            funding profile is built from live business activity, not old credit history.
          </p>
        </div>

        <div className="mt-10">
          <FundingProfileStrip />
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {fundingPillars.map((pillar, i) => {
            const pct = Math.round((pillar.value / pillar.max) * 100);
            return (
              <div
                key={pillar.title}
                className={`card-shadow relative rounded-2xl border p-6 transition-transform hover:-translate-y-1 ${pillar.tint} ${
                  i === 4 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <span className="absolute left-4 top-4 text-xs font-bold text-muted/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="relative mx-auto w-fit sm:mx-0">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${pillar.icon}`}
                  >
                    {pillar.emoji}
                  </div>
                  <span
                    className={`absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full ring-2 ring-white ${pillar.dot}`}
                  />
                </div>
                <h3 className="mt-4 text-lg font-bold text-ink">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{pillar.description}</p>
                <div className="mt-4 border-t border-black/5 pt-4">
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="font-semibold text-ink">Signal strength</span>
                    <span className="font-bold text-ink">
                      {pillar.value}
                      <span className="font-normal text-muted-light">/{pillar.max}</span>
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-black/5">
                    <div
                      className={`h-2 rounded-full ${pillar.barColor}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
