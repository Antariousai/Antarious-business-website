import { ScreenshotFrame } from "@/components/ScreenshotFrame";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { APP_URL } from "@/data/demo";

const features = [
  {
    id: "posts",
    label: "Posts",
    title: "Social posts, written for you",
    description: "Tell Freya what you want to say. She drafts the caption and schedules it.",
    image: "/screenshots/create-post.png",
    alt: "Antarious AI create post screen with Freya drafting a caption",
    width: 4096,
    height: 2324,
    reverse: false,
    badge: "bg-pink/15 text-pink border border-pink/25",
    frameBorder: "border-pink/20",
  },
  {
    id: "messages",
    label: "Messages",
    title: "Customer replies, drafted for you",
    description: "A customer messages you? Freya writes the reply. You tap Send.",
    image: "/screenshots/messages-inbox.png",
    alt: "Antarious AI messages inbox with Freya draft reply",
    width: 4096,
    height: 2060,
    reverse: true,
    badge: "bg-cyan/15 text-cyan-bright border border-cyan/25",
    frameBorder: "border-cyan/20",
  },
  {
    id: "customers",
    label: "Customers",
    title: "New buyers, found for you",
    description: "Leads and deals show up ready. Freya tracks who to follow up with.",
    image: "/screenshots/crm-pipeline.png",
    alt: "Customer deals board in Antarious AI",
    width: 4096,
    height: 2076,
    reverse: false,
    badge: "bg-orange/15 text-orange border border-orange/25",
    frameBorder: "border-orange/20",
  },
  {
    id: "money",
    label: "Money",
    title: "Invoices, chased for you",
    description: "See what you're owed, what's overdue, and what Freya already drafted.",
    image: "/screenshots/money-dashboard.png",
    alt: "Money dashboard — invoices and cash flow",
    width: 4096,
    height: 2060,
    reverse: true,
    badge: "bg-green/15 text-green border border-green/25",
    frameBorder: "border-green/20",
  },
];

export function FeatureShowcase() {
  return (
    <section id="features" className="relative overflow-hidden bg-page px-5 py-16 sm:px-8 sm:py-20">
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-pink/6 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-72 w-72 rounded-full bg-cyan/8 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow>Up close</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            See Antarious AI{" "}
            <span className="text-gradient-cyan">in action</span>
          </h2>
          <p className="mt-3 text-lg text-muted">
            Posts, messages, customers, and money — each area of the app, shown for real.
          </p>
        </div>

        <div className="mt-14 space-y-16 sm:space-y-20">
          {features.map((f, i) => (
            <div
              key={f.id}
              className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${
                f.reverse ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div>
                <span className="text-xs font-bold text-muted/40">
                  {String(i + 1).padStart(2, "0")} / {String(features.length).padStart(2, "0")}
                </span>
                <span
                  className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${f.badge}`}
                >
                  {f.label}
                </span>
                <h3 className="mt-4 text-2xl font-extrabold text-ink sm:text-3xl">{f.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-muted">{f.description}</p>
              </div>
              <ScreenshotFrame
                src={f.image}
                alt={f.alt}
                width={f.width}
                height={f.height}
                label={f.label}
                labelClass={f.badge}
                borderClass={f.frameBorder}
                priority={i === 0}
              />
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href={APP_URL}
            className="inline-flex rounded-full bg-gradient-to-r from-cyan-bright to-cyan px-8 py-4 text-base font-bold text-white btn-glow-cyan transition-transform hover:scale-105"
          >
            See it in the app →
          </a>
        </div>
      </div>
    </section>
  );
}
