import { DemoVideoFrame } from "@/components/DemoVideoFrame";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { APP_URL } from "@/data/demo";

const features = [
  {
    id: "posts",
    label: "Posts",
    title: "Social posts, written for you",
    description: "Tell Freya what you want to say. She drafts the caption and schedules it.",
    video: "/videos/freya-social-demo.mp4",
    alt: "Freya social posts demo — creating and publishing content",
    reverse: false,
    badge: "bg-pink/15 text-pink border border-pink/25",
    frameBorder: "border-pink/20",
  },
  {
    id: "messages",
    label: "Messages",
    title: "Customer replies, drafted for you",
    description: "A customer messages you? Freya writes the reply. You tap Send.",
    video: "/videos/freya-messages-demo.mp4",
    alt: "Freya messages demo — drafting and sending customer replies",
    reverse: true,
    badge: "bg-cyan/15 text-cyan-bright border border-cyan/25",
    frameBorder: "border-cyan/20",
  },
  {
    id: "customers",
    label: "Customers",
    title: "New buyers, found for you",
    description: "Leads and deals show up ready. Freya tracks who to follow up with.",
    video: "/videos/freya-customers-demo.mp4",
    alt: "Freya customers demo — finding leads and managing deals",
    reverse: false,
    badge: "bg-orange/15 text-orange border border-orange/25",
    frameBorder: "border-orange/20",
  },
  {
    id: "finance",
    label: "Finance",
    title: "Invoices, chased for you",
    description: "See what you're owed, what's overdue, and what Freya already drafted.",
    video: "/videos/freya-money-demo.mp4",
    alt: "Freya Finance demo — tracking cash and chasing overdue invoices",
    reverse: true,
    badge: "bg-green/15 text-green border border-green/25",
    frameBorder: "border-green/20",
  },
];

export function FeatureShowcase() {
  return (
    <section id="features" className="site-section bg-page">
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-pink/6 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-72 w-72 rounded-full bg-cyan/8 blur-3xl" />

      <div className="site-container">
        <div className="site-heading">
          <SectionEyebrow>Up close</SectionEyebrow>
          <h2 className="mt-3 text-[1.625rem] font-extrabold tracking-tight text-ink sm:text-4xl">
            See Antarious AI{" "}
            <span className="text-gradient-cyan">in action</span>
          </h2>
          <p className="mt-3 text-[0.9375rem] text-muted sm:text-lg">
            Posts, messages, customers, and Finance — each area of the app, shown for real.
          </p>
        </div>

        <div className="mt-8 space-y-8 md:mt-12 md:space-y-12 lg:space-y-14">
          {features.map((f, i) => {
            const copy = (
              <div className={f.reverse ? "site-copy-start" : "site-copy-end"}>
                <span className="text-xs font-bold text-muted/40">
                  {String(i + 1).padStart(2, "0")} / {String(features.length).padStart(2, "0")}
                </span>
                <span
                  className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${f.badge}`}
                >
                  {f.label}
                </span>
                <h3 className="mt-3 text-xl font-extrabold text-ink sm:mt-4 sm:text-2xl md:text-3xl">{f.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted sm:mt-3 sm:text-lg">{f.description}</p>
              </div>
            );

            const shot = (
              <div className="site-shot">
                <DemoVideoFrame
                  src={f.video}
                  alt={f.alt}
                  label={f.label}
                  labelClass={f.badge}
                  borderClass={f.frameBorder}
                  className="demo-video-mobile-cover w-full"
                />
              </div>
            );

            return (
              <div
                key={f.id}
                className={`mobile-feature-block md:border-0 md:bg-transparent md:p-0 md:shadow-none ${f.reverse ? "site-split-reverse" : "site-split"}`}
              >
                {f.reverse ? (
                  <>
                    {shot}
                    {copy}
                  </>
                ) : (
                  <>
                    {copy}
                    {shot}
                  </>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-14 text-center lg:mt-16">
          <a
            href={APP_URL}
            className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-cyan-bright to-cyan px-8 py-4 text-base font-bold text-white btn-glow-cyan transition-transform hover:scale-105 sm:w-auto"
          >
            See it in the app →
          </a>
        </div>
      </div>
    </section>
  );
}
