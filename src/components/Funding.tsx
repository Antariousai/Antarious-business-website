import { FINANCE_URL } from "@/data/demo";
import { SectionEyebrow } from "@/components/SectionEyebrow";

const loop = [
  {
    step: "01",
    brand: "Antarious AI",
    title: "Freya runs your business",
    description:
      "Marketing, sales, messages, and money — handled on autopilot. You just approve.",
    emoji: "✨",
    icon: "icon-pill-cyan",
    accent: "text-cyan",
    tint: "card-tint-cyan",
    border: "border-t-cyan",
    bar: "from-cyan/80 via-cyan/40 to-transparent",
    ring: "ring-cyan/30",
    glow: "group-hover:shadow-[0_16px_48px_rgba(56,189,248,0.22)]",
  },
  {
    step: "02",
    brand: "Funding profile",
    title: "Your potential becomes visible",
    description:
      "Live sales, cash flow, and growth data build a prospective funding profile — collateral-free, forward-looking.",
    emoji: "📈",
    icon: "icon-pill-orange",
    accent: "text-orange",
    tint: "card-tint-orange",
    border: "border-t-orange",
    bar: "from-orange-hot/80 via-orange/40 to-transparent",
    ring: "ring-orange/30",
    glow: "group-hover:shadow-[0_16px_48px_rgba(251,191,36,0.2)]",
  },
  {
    step: "03",
    brand: "Antarious Finance",
    title: "Get funded",
    description:
      "Turn your score into loans and growth capital — when you're ready.",
    emoji: "🏦",
    icon: "icon-pill-green",
    accent: "text-green",
    tint: "card-tint-green",
    border: "border-t-green",
    bar: "from-green-hot/80 via-green/40 to-transparent",
    ring: "ring-green/30",
    glow: "group-hover:shadow-[0_16px_48px_rgba(52,211,153,0.22)]",
  },
];

export function Funding() {
  return (
    <section
      id="funding"
      className="payoff-section payoff-section-home site-section-payoff"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="payoff-section-home__mesh" aria-hidden />
        <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-pink/20 blur-3xl dark:bg-pink/15" />
        <div className="absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-cyan/20 blur-3xl dark:bg-cyan/15" />
        <div className="absolute bottom-0 left-1/2 h-72 w-[700px] -translate-x-1/2 rounded-full bg-green/15 blur-3xl dark:bg-green/10" />
        <div className="absolute left-1/2 top-[12%] h-64 w-64 -translate-x-1/2 rounded-full bg-purple-500/10 blur-3xl dark:bg-purple-500/8" />
      </div>

      <div className="site-container">
        <div className="site-heading">
          <SectionEyebrow>The payoff</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-5xl dark:text-white">
            What if running your business could make you{" "}
            <span className="text-gradient-vibrant">fundable?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted dark:text-white/65">
            Traditional finance looks backward. Antarious Finance looks forward — collateral-free
            funding based on where your business is going.
          </p>
        </div>

        <div className="relative mt-14 md:mt-16">
          <div className="grid gap-5 md:grid-cols-3 md:gap-4 lg:gap-5">
            {loop.map((item) => (
              <div key={item.brand} className="group relative">
                <div
                  className={`card-shadow relative h-full overflow-hidden rounded-2xl border border-black/8 border-t-4 p-6 transition-all duration-300 group-hover:-translate-y-1.5 dark:border-white/10 sm:p-7 ${item.tint} ${item.border} ${item.glow}`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full bg-black/5 text-xs font-bold text-ink ring-1 ring-black/8 dark:bg-white/10 dark:text-white dark:ring-white/10 ${item.ring}`}
                    >
                      {item.step}
                    </span>
                    <span className={`text-[11px] font-bold uppercase tracking-widest sm:text-xs ${item.accent}`}>
                      {item.brand}
                    </span>
                  </div>
                  <div
                    className={`mt-5 flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ring-2 ring-black/8 transition-transform duration-300 group-hover:scale-110 dark:ring-white/10 ${item.icon}`}
                  >
                    {item.emoji}
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-ink dark:text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted dark:text-white/60">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="payoff-cta-panel relative mt-14 overflow-hidden rounded-3xl p-8 text-center sm:p-10">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/50 to-transparent" />
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-green/20 blur-3xl dark:bg-green/15" />
          <div className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-cyan/20 blur-3xl dark:bg-cyan/15" />
          <p className="relative mx-auto max-w-xl text-base leading-relaxed text-muted dark:text-white/70">
            Running your business on{" "}
            <span className="font-semibold text-ink dark:text-white">Antarious AI</span> builds the live profile{" "}
            <span className="font-semibold text-ink dark:text-white">Antarious Finance</span> uses to fund your
            growth — no collateral required.
          </p>
          <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="/funding"
              className="inline-flex w-full rounded-full bg-gradient-to-r from-green-hot to-green px-8 py-3.5 text-sm font-bold text-white btn-glow-green transition-transform hover:scale-105 sm:w-auto"
            >
              How funding works →
            </a>
            <a
              href={FINANCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full rounded-full border border-black/10 bg-white/80 px-8 py-3.5 text-sm font-semibold text-ink backdrop-blur-sm transition-colors hover:bg-white dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/15 sm:w-auto"
            >
              Get funded →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
