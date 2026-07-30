import { SectionEyebrow } from "@/components/SectionEyebrow";
import {
  GrowthMock,
  InvoiceMock,
  WorkingCapitalMock,
} from "@/components/funding/SolutionMocks";

const solutions = [
  {
    title: "Working capital",
    description:
      "Fund day-to-day operations and seize opportunities without draining your cash reserves.",
    emoji: "💰",
    tint: "card-tint-cyan",
    icon: "icon-pill-cyan",
    accent: "text-cyan-bright",
    border: "border-t-cyan",
    Mock: WorkingCapitalMock,
  },
  {
    title: "Invoice financing",
    description:
      "Turn unpaid invoices into immediate cash. Get paid now while your customers pay on their terms.",
    emoji: "📄",
    tint: "card-tint-orange",
    icon: "icon-pill-orange",
    accent: "text-orange",
    border: "border-t-orange",
    Mock: InvoiceMock,
  },
  {
    title: "Growth capital",
    description:
      "Invest in inventory, marketing, or expansion — funded based on your business potential, not collateral.",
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
    <section className="relative overflow-hidden bg-white px-5 py-16 sm:px-8 sm:py-20">
      <div className="pointer-events-none absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-green/6 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow>What you can access</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Funding built for{" "}
            <span className="text-gradient-cyan">how you actually grow</span>
          </h2>
          <p className="mt-4 text-lg text-muted">
            Collateral-free financing options designed for small businesses — not
            traditional bank products.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {solutions.map((item) => (
            <div
              key={item.title}
              className={`card-shadow h-full rounded-2xl border border-t-4 p-6 transition-transform hover:-translate-y-1 ${item.tint} ${item.border}`}
            >
              <p className={`text-xs font-bold uppercase tracking-widest ${item.accent}`}>
                Antarious Finance
              </p>
              <div
                className={`mt-4 flex h-12 w-12 items-center justify-center rounded-2xl text-2xl ${item.icon}`}
              >
                {item.emoji}
              </div>
              <h3 className="mt-4 text-xl font-bold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              <item.Mock />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
