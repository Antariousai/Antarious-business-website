import { DemoVideoFrame } from "@/components/DemoVideoFrame";
import { SectionEyebrow } from "@/components/SectionEyebrow";

const DASHBOARD_DEMO_VIDEO = "/videos/freya-dashboard-demo.mp4";

const highlights = [
  { label: "Home", desc: "What needs your OK" },
  { label: "Sidebar", desc: "Posts, leads, money & more" },
  { label: "Freya", desc: "Drafts waiting to approve" },
];

export function DashboardPreview() {
  return (
    <section className="site-section bg-white max-md:pt-12">
      <div className="pointer-events-none absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-cyan/8 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-1/4 h-80 w-80 rounded-full bg-pink/6 blur-3xl" />

      <div className="site-container">
        <div className="site-heading">
          <SectionEyebrow>Inside the app</SectionEyebrow>
          <h2 className="mt-3 text-[1.625rem] font-extrabold tracking-tight text-ink sm:text-4xl">
            Your whole business,{" "}
            <span className="text-gradient-cyan">one dashboard</span>
          </h2>
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted sm:mt-4 sm:text-lg">
            Open Antarious AI and see what Freya&apos;s already done — posts drafted,
            replies ready, leads spotted. You just review and tap Approve.
          </p>
        </div>

        <div className="relative mt-8 sm:mt-10 lg:mt-12">
          <div
            className="pointer-events-none absolute inset-x-0 top-1/2 h-56 -translate-y-1/2 rounded-full bg-gradient-to-r from-cyan/20 via-pink/10 to-green/15 blur-3xl"
            aria-hidden
          />
          <DemoVideoFrame
            src={DASHBOARD_DEMO_VIDEO}
            alt="Freya dashboard demo — Home view with Freya's queue and business overview"
            label="Home"
            labelClass="bg-cyan/15 text-cyan-bright border border-cyan/25"
            borderClass="border-cyan/20"
            className="demo-video-mobile-cover w-full"
          />
        </div>

        <div className="mobile-chip-row mt-6 md:mt-8 md:flex md:flex-wrap md:items-center md:justify-center md:gap-4 md:overflow-visible">
          {highlights.map((item) => (
            <span
              key={item.label}
              className="inline-flex flex-col items-center gap-0.5 rounded-2xl border border-black/8 bg-page px-4 py-2.5 text-center text-sm md:flex-row md:gap-2 md:rounded-full md:py-2"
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
