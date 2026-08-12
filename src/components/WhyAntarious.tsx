import { APP_URL } from "@/data/demo";
import { SectionEyebrow } from "@/components/SectionEyebrow";

const contrast = [
  {
    icon: "✍️",
    old: "You write every post, reply, and follow-up yourself",
    antarious: "Freya drafts posts, replies, and outreach — you tap Approve",
  },
  {
    icon: "💬",
    old: "Leads slip through in DMs and comments",
    antarious: "Freya spots interested buyers and tracks who to close",
  },
  {
    icon: "📱",
    old: "You juggle five apps just to stay visible",
    antarious: "One app for marketing and sales. Freya handles the rest.",
  },
];

export function WhyAntarious() {
  return (
    <section id="why" className="site-section bg-white">
      <div className="pointer-events-none absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-cyan/6 blur-3xl" />

      <div className="site-container">
        <div className="site-heading">
          <SectionEyebrow>Why Antarious</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Stop doing marketing and sales{" "}
            <span className="text-gradient-cyan">the hard way.</span>
          </h2>
          <p className="mt-4 text-lg text-muted">
            Most small businesses are stuck writing posts, chasing DMs, and losing leads.
            Antarious AI does all of it for you.
          </p>
        </div>

        <div className="contrast-dark-card relative mt-12 overflow-hidden rounded-3xl bg-gradient-to-br from-sidebar via-[#0f1e30] to-[#0a1628]">
          <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-pink/25 blur-3xl" />
          <div className="pointer-events-none absolute -right-24 top-1/3 h-64 w-64 rounded-full bg-cyan/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 left-1/3 h-48 w-48 rounded-full bg-green/15 blur-3xl" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/60 to-transparent" />

          <div className="relative grid grid-cols-2 border-b border-white/10">
            <div className="flex items-center justify-center border-r border-white/10 px-4 py-5 sm:px-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm font-bold text-white/55 ring-1 ring-white/10">
                <span className="text-base" aria-hidden>😓</span>
                The usual way
              </span>
            </div>
            <div className="contrast-win-header flex items-center justify-center px-4 py-5 sm:px-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-cyan/15 px-4 py-2 text-sm font-bold text-cyan ring-1 ring-cyan/30">
                <span className="text-base" aria-hidden>✨</span>
                With Antarious AI
              </span>
            </div>
          </div>

          {contrast.map((row, i) => (
            <div
              key={row.old}
              className={`group relative grid grid-cols-2 transition-colors ${i < contrast.length - 1 ? "border-b border-white/8" : ""}`}
            >
              <div className="flex items-start gap-3 border-r border-white/8 px-4 py-5 transition-colors group-hover:bg-white/[0.02] sm:gap-4 sm:px-8 sm:py-6">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-lg ring-1 ring-red-400/25 sm:h-11 sm:w-11"
                  aria-hidden
                >
                  {row.icon}
                </span>
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-red-400/80">
                    Manual
                  </span>
                  <p className="mt-1 text-sm leading-relaxed text-white/50 line-through decoration-red-400/30 decoration-1">
                    {row.old}
                  </p>
                </div>
              </div>
              <div className="contrast-win-col flex items-start gap-3 px-4 py-5 transition-colors group-hover:bg-cyan/[0.06] sm:gap-4 sm:px-8 sm:py-6">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan/25 to-green/20 text-base font-bold text-green ring-1 ring-cyan/30 sm:h-11 sm:w-11"
                  aria-hidden
                >
                  ✓
                </span>
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-cyan">
                    With Freya
                  </span>
                  <p className="mt-1 text-sm font-semibold leading-relaxed text-white">
                    {row.antarious}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted">
            <span className="font-semibold text-ink">Antarious AI</span> is the easiest way to
            run your marketing and sales. Freya writes, replies, and follows up — you stay in
            control with one tap.
          </p>
          <a
            href={APP_URL}
            className="mt-8 inline-flex rounded-full bg-gradient-to-r from-cyan-bright to-cyan px-8 py-3.5 text-sm font-bold text-white btn-glow-cyan transition-transform hover:scale-105"
          >
            Try Antarious AI free →
          </a>
        </div>
      </div>
    </section>
  );
}
