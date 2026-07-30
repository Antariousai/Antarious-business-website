import { SectionEyebrow } from "@/components/SectionEyebrow";

const does = [
  {
    emoji: "📱",
    title: "Posts for you",
    description: "Drafts and schedules your social media posts.",
    tint: "card-tint-pink",
    icon: "icon-pill-pink",
    dot: "bg-pink",
    bar: "from-pink-hot/70 via-pink/40 to-transparent",
    label: "Marketing",
    hover: "hover:shadow-[0_12px_40px_rgba(251,113,133,0.18)]",
  },
  {
    emoji: "💬",
    title: "Replies to customers",
    description: "Every message gets a reply draft. You just hit Send.",
    tint: "card-tint-cyan",
    icon: "icon-pill-cyan",
    dot: "bg-cyan",
    bar: "from-cyan-bright/70 via-cyan/40 to-transparent",
    label: "Inbox",
    hover: "hover:shadow-[0_12px_40px_rgba(56,189,248,0.18)]",
  },
  {
    emoji: "🎯",
    title: "Finds new customers",
    description: "She spots interested people and helps you close the sale.",
    tint: "card-tint-orange",
    icon: "icon-pill-orange",
    dot: "bg-orange",
    bar: "from-orange-hot/70 via-orange/40 to-transparent",
    label: "Sales",
    hover: "hover:shadow-[0_12px_40px_rgba(251,191,36,0.2)]",
  },
  {
    emoji: "💰",
    title: "Handles your money",
    description: "Invoices, overdue payments, and bills — all taken care of.",
    tint: "card-tint-green",
    icon: "icon-pill-green",
    dot: "bg-green",
    bar: "from-green-hot/70 via-green/40 to-transparent",
    label: "Finance",
    hover: "hover:shadow-[0_12px_40px_rgba(52,211,153,0.18)]",
  },
];

export function Pillars() {
  return (
    <section className="relative overflow-hidden bg-page px-5 py-16 sm:px-8 sm:py-20">
      <div className="section-glow pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl">
        <div className="text-center">
          <SectionEyebrow>The product</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Marketing and sales,{" "}
            <span className="text-gradient-cyan">handled for you</span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-lg text-muted">
            Posts, replies, leads, and follow-ups — Freya does the work. You just approve.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {does.map((item, i) => (
            <div
              key={item.title}
              className={`group card-shadow relative overflow-hidden rounded-2xl border p-6 text-center transition-all duration-300 hover:-translate-y-1 ${item.tint} ${item.hover}`}
            >
              <div
                className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.bar}`}
                aria-hidden
              />
              <span className="absolute left-4 top-4 rounded-md bg-black/[0.04] px-2 py-0.5 text-[10px] font-bold tracking-wider text-muted/50">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="relative mx-auto mt-1 w-fit">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl shadow-sm ring-2 ring-white transition-transform duration-300 group-hover:scale-105 ${item.icon}`}
                >
                  {item.emoji}
                </div>
                <span
                  className={`absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full ring-2 ring-white ${item.dot}`}
                />
              </div>
              <span className="mt-4 inline-block text-[10px] font-bold uppercase tracking-widest text-muted/60">
                {item.label}
              </span>
              <h3 className="mt-1 text-lg font-bold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
