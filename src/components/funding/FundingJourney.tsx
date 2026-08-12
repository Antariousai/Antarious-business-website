import { SectionEyebrow } from "@/components/SectionEyebrow";

const steps = [
  {
    step: "01",
    title: "Connect",
    label: "Agreement",
    description:
      "Run your business on Antarious AI. Your live sales, customers, and cash flow data flow in automatically — straight from how you run the business.",
    bar: "from-cyan-bright/70 via-cyan/40 to-transparent",
    border: "border-cyan/25",
    bg: "card-tint-cyan",
    badge: "border-cyan/25 bg-cyan/15 text-cyan-bright",
    hover: "hover:shadow-[0_12px_40px_rgba(56,189,248,0.18)]",
  },
  {
    step: "02",
    title: "Evaluate",
    label: "Assessment",
    description:
      "We assess your business potential and live activity — order quality, growth trajectory, and cash flow capacity. Not just credit history.",
    bar: "from-orange-hot/70 via-orange/40 to-transparent",
    border: "border-orange/25",
    bg: "card-tint-orange",
    badge: "border-orange/25 bg-orange/15 text-orange",
    hover: "hover:shadow-[0_12px_40px_rgba(251,191,36,0.2)]",
  },
  {
    step: "03",
    title: "Onboard",
    label: "Offer",
    description:
      "Receive a tailored funding offer based on what your business can actually support. Complete verification digitally and activate.",
    bar: "from-pink-hot/70 via-pink/40 to-transparent",
    border: "border-pink/25",
    bg: "card-tint-pink",
    badge: "border-pink/25 bg-pink/15 text-pink",
    hover: "hover:shadow-[0_12px_40px_rgba(251,113,133,0.18)]",
  },
  {
    step: "04",
    title: "Grow",
    label: "Execution",
    description:
      "Access working capital, invoice financing, or growth funding — and put it to work. Your profile keeps building as you scale.",
    bar: "from-green-hot/70 via-green/40 to-transparent",
    border: "border-green/25",
    bg: "card-tint-green",
    badge: "border-green/25 bg-green/15 text-green",
    hover: "hover:shadow-[0_12px_40px_rgba(52,211,153,0.18)]",
  },
];

const principles = [
  {
    emoji: "🔓",
    title: "Collateral-free",
    description:
      "No property or assets locked up as security. Funding is based on your business potential and live operating data.",
    tint: "card-tint-green",
    icon: "icon-pill-green",
    bar: "from-green-hot/70 via-green/40 to-transparent",
    hover: "hover:shadow-[0_12px_40px_rgba(52,211,153,0.18)]",
  },
  {
    emoji: "🔭",
    title: "Forward-looking",
    description:
      "We don't judge you on old bank history. Your funding profile reflects where your business is going.",
    tint: "card-tint-cyan",
    icon: "icon-pill-cyan",
    bar: "from-cyan-bright/70 via-cyan/40 to-transparent",
    hover: "hover:shadow-[0_12px_40px_rgba(56,189,248,0.18)]",
  },
  {
    emoji: "⚖️",
    title: "Responsible by design",
    description:
      "Funding is sized to what your business can support — protecting you from taking on more than you can handle.",
    tint: "card-tint-orange",
    icon: "icon-pill-orange",
    bar: "from-orange-hot/70 via-orange/40 to-transparent",
    hover: "hover:shadow-[0_12px_40px_rgba(251,191,36,0.2)]",
  },
];

export function FundingJourney() {
  return (
    <section className="site-section bg-white">
      <div className="pointer-events-none absolute -right-32 bottom-20 h-72 w-72 rounded-full bg-green/8 blur-3xl" />

      <div className="site-container">
        <div className="site-heading">
          <SectionEyebrow>Get started</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Funded in four simple steps
          </h2>
          <p className="mt-4 text-lg text-muted">
            From connecting your business to accessing capital — designed to be fast,
            digital, and straightforward.
          </p>
        </div>

        <div className="relative mt-12">
          <div
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-10 hidden h-0.5 bg-gradient-to-r from-cyan/30 via-orange/30 via-pink/30 to-green/30 lg:block"
            aria-hidden
          />
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {steps.map((item) => (
            <div
              key={item.step}
              className={`group card-shadow relative h-full overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${item.bg} ${item.border} ${item.hover}`}
            >
              <div
                className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.bar}`}
                aria-hidden
              />
              <div
                className="absolute -top-3 left-1/2 hidden h-6 w-6 -translate-x-1/2 rounded-full border-2 border-white bg-gradient-to-br from-cyan to-green shadow-md lg:block"
                aria-hidden
              />
              <div className="p-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-muted/40">{item.step}</span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${item.badge}`}
                >
                  {item.label}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-bold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            </div>
          ))}
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3 sm:gap-5">
          {principles.map((item) => (
            <div
              key={item.title}
              className={`group card-shadow relative overflow-hidden rounded-2xl border p-6 text-center transition-all duration-300 hover:-translate-y-1 ${item.tint} ${item.hover}`}
            >
              <div
                className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.bar}`}
                aria-hidden
              />
              <div
                className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${item.icon}`}
              >
                {item.emoji}
              </div>
              <h3 className="mt-4 text-base font-bold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
