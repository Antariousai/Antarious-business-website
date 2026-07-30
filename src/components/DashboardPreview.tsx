import { ScreenshotFrame } from "@/components/ScreenshotFrame";
import { SectionEyebrow } from "@/components/SectionEyebrow";

const highlights = [
  { label: "Today", desc: "What needs your OK" },
  { label: "Sidebar", desc: "Posts, leads, money & more" },
  { label: "Freya", desc: "Drafts waiting to approve" },
];

export function DashboardPreview() {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-16 sm:px-8 sm:py-20">
      <div className="pointer-events-none absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-cyan/8 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-1/4 h-80 w-80 rounded-full bg-pink/6 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow>Inside the app</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Your whole business,{" "}
            <span className="text-gradient-cyan">one dashboard</span>
          </h2>
          <p className="mt-4 text-lg text-muted">
            Open Antarious AI and see what Freya&apos;s already done — posts drafted,
            replies ready, leads spotted. You just review and tap Approve.
          </p>
        </div>

        <div className="relative mt-12 lg:mt-14">
          <div
            className="pointer-events-none absolute inset-x-[6%] top-1/2 h-56 -translate-y-1/2 rounded-full bg-gradient-to-r from-cyan/20 via-pink/10 to-green/15 blur-3xl"
            aria-hidden
          />
          <ScreenshotFrame
            src="/screenshots/dashboard-today.png"
            alt="Antarious AI Today dashboard — Freya's queue and business overview for Joy's Bakery"
            width={4096}
            height={1912}
            label="Today"
            labelClass="bg-cyan/15 text-cyan-bright border border-cyan/25"
            borderClass="border-cyan/20"
            priority
            sizes="(min-width: 1280px) 1280px, (min-width: 768px) 94vw, 100vw"
          />
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {highlights.map((item) => (
            <span
              key={item.label}
              className="inline-flex items-center gap-2 rounded-full border border-black/8 bg-page px-4 py-2 text-sm"
            >
              <span className="font-bold text-ink">{item.label}</span>
              <span className="text-muted">· {item.desc}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
