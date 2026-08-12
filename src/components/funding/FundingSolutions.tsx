import { SectionEyebrow } from "@/components/SectionEyebrow";
import {
  GrowthMock,
  InvoiceMock,
  WorkingCapitalMock,
} from "@/components/funding/SolutionMocks";

const solutions = [
  {
    title: "Working capital",
    description: "Cover day-to-day costs and jump on opportunities — without draining cash.",
    emoji: "💰",
    tint: "card-tint-cyan",
    icon: "icon-pill-cyan",
    accent: "text-cyan-bright",
    border: "border-t-cyan",
    Mock: WorkingCapitalMock,
  },
  {
    title: "Invoice financing",
    description: "Turn unpaid invoices into cash now. Your customers keep their payment terms.",
    emoji: "📄",
    tint: "card-tint-orange",
    icon: "icon-pill-orange",
    accent: "text-orange",
    border: "border-t-orange",
    Mock: InvoiceMock,
  },
  {
    title: "Growth capital",
    description: "Fund inventory, marketing, or expansion — sized to what your business can support.",
    emoji: "🚀",
    tint: "card-tint-green",
    icon: "icon-pill-green",
    accent: "text-green",
    border: "border-t-green",
    Mock: GrowthMock,
  },
];

export function FundingSolutions() {
  return (
    <section className="site-section bg-white">
      <div className="pointer-events-none absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-green/6 blur-3xl" />

      <div className="site-container">
        <div className="site-heading">
          <SectionEyebrow>What you can access</SectionEyebrow>
          <h2 className="mt-3 text-[1.625rem] font-extrabold tracking-tight text-ink sm:text-4xl">
            Three ways to{" "}
            <span className="text-gradient-cyan">fund your growth</span>
          </h2>
          <p className="mt-3 text-[0.9375rem] text-muted sm:text-lg">
            Collateral-free options designed for how small businesses actually operate.
          </p>
        </div>

        <div className="mt-8 grid gap-3 md:mt-10 md:grid-cols-3 md:gap-4 lg:gap-5">
          {solutions.map((item) => (
            <div
              key={item.title}
              className={`card-shadow h-full rounded-2xl border border-black/8 border-t-4 p-5 transition-transform hover:-translate-y-1 dark:border-white/10 md:p-6 ${item.tint} ${item.border}`}
            >
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-2xl text-xl ${item.icon}`}
              >
                {item.emoji}
              </div>
              <h3 className="mt-3 text-lg font-bold text-ink sm:text-xl">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.description}</p>
              <item.Mock />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
