import { SectionEyebrow } from "@/components/SectionEyebrow";
import { ScreenshotFrame } from "@/components/ScreenshotFrame";

const signals = [
  { label: "Income", value: "$5,955", tint: "bg-green/10 text-green" },
  { label: "Expenses", value: "$2,858", tint: "bg-pink/10 text-pink" },
  { label: "Net profit", value: "$3,097", tint: "bg-cyan/10 text-cyan-bright" },
];

export function FundingShowcase() {
  return (
    <section className="site-section bg-sidebar">
      <div className="hero-glow pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-cyan/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-1/4 h-72 w-72 rounded-full bg-green/12 blur-3xl" />

      <div className="site-container">
        <div className="site-split-reverse">
          <div className="site-shot">
            <div className="animate-float">
              <ScreenshotFrame
                src="/screenshots/funding-live-data.png"
                alt="Antarious AI money reports — cash flow, aged receivables and payables"
                width={4096}
                height={2000}
                label="Reports"
                labelClass="bg-green/15 text-green border border-green/25"
                borderClass="border-green/20"
                sizes="(min-width: 1536px) 1400px, (min-width: 1024px) 68vw, 100vw"
                className="w-full"
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-2 lg:justify-start">
              {signals.map((s) => (
                <span
                  key={s.label}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold ${s.tint}`}
                >
                  {s.label}: <strong>{s.value}</strong>
                </span>
              ))}
            </div>
          </div>

          <div className="site-copy-start text-center lg:text-left">
            <SectionEyebrow onDark>Live data</SectionEyebrow>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Your business already tells the{" "}
              <span className="text-gradient-cyan">funding story</span>
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/60">
              Profit &amp; loss, invoices, and cash flow from Antarious AI feed your
              prospective funding profile — built automatically from the data already in
              Antarious AI.
            </p>

            <div className="mt-6 space-y-3 lg:mt-8">
              {[
                {
                  icon: "📊",
                  title: "Real-time cash flow",
                  desc: "See what you're owed and what's coming in — scored as it happens.",
                },
                {
                  icon: "🔗",
                  title: "Connected automatically",
                  desc: "Run your business in Antarious AI. Your funding profile builds itself.",
                },
                {
                  icon: "✅",
                  title: "Trusted signals",
                  desc: "Live operational data lenders can rely on — not self-reported forms.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-left backdrop-blur-sm"
                >
                  <span className="text-xl" aria-hidden>
                    {item.icon}
                  </span>
                  <div>
                    <p className="font-bold text-white">{item.title}</p>
                    <p className="mt-0.5 text-sm text-white/55">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
