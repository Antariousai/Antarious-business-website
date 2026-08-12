import type { Metadata } from "next";
import { createPageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Navbar } from "@/components/Navbar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Footer } from "@/components/Footer";
import { FreyaAvatar } from "@/components/FreyaAvatar";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { APP_URL } from "@/data/demo";

export const metadata: Metadata = createPageMetadata({
  title: "About Antarious AI — Freya, your AI Manager",
  description: "Antarious AI builds Freya so small businesses get Marketing, Sales, and Finance moving — with human approval before anything goes out.",
  path: "/about",
  keywords: ["about Antarious","Freya AI Manager","AI for small businesses"],
});

const principles = [
  {
    id: "human-approval",
    title: "Human approval on every action",
    body: "No post, reply, outreach, or payment reminder goes out without you. Freya prepares. You decide. Accountability stays with you.",
  },
  {
    id: "audit-trail",
    title: "A clear trail on everything",
    body: "Every draft, edit, approval, and send is easy to follow — so you always know what Freya did and what you signed off.",
  },
  {
    id: "control",
    title: "You stay in control",
    body: "Edit Freya’s wording, change the timing, or reject a suggestion entirely. She amplifies your judgement — she doesn’t replace it.",
  },
  {
    id: "security",
    title: "Security for real business data",
    body: "Your customers, messages, and money details deserve careful handling. We build for environments where trust is an operational requirement — not a slogan.",
  },
];

const beliefs = [
  {
    title: "AI should amplify people, not replace judgement",
    body: "The work that matters most — customer relationships, creative direction, pricing calls — is still yours. Freya handles the drafting and follow-up so you can do the parts only you can do.",
  },
  {
    title: "Accountability cannot be automated",
    body: "When an action reaches a customer or moves money, a person must own it. Every Antarious workflow is built around that principle.",
  },
  {
    title: "Intelligence should arrive before you ask",
    body: "Freya doesn’t wait for prompts. She drafts posts, replies, leads, and reminders from how your business actually runs — then queues them for approval.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <Navbar />
      <main id="main-content">
        <section className="relative overflow-hidden bg-white pb-12 pt-[max(5.5rem,calc(env(safe-area-inset-top)+4.5rem))] dark:bg-transparent sm:pb-16 sm:pt-28">
          <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-cyan/12 blur-3xl" />
          <div className="pointer-events-none absolute -right-20 top-32 h-64 w-64 rounded-full bg-pink/10 blur-3xl" />

          <div className="site-container relative">
            <div className="mx-auto max-w-3xl text-center">
              <FreyaAvatar size={72} className="mx-auto ring-4 ring-cyan/15 shadow-lg" />
              <div className="mt-5">
                <SectionEyebrow>About Antarious AI</SectionEyebrow>
              </div>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
                One operator for the{" "}
                <span className="text-gradient-cyan">work that never ends</span>
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                Posts, replies, follow-ups, and money reminders stack up every week. Freya drafts them
                from how your business actually runs — then waits for your yes before anything leaves.
              </p>
            </div>
          </div>
        </section>

        <section className="site-section bg-page">
          <div className="site-container">
            <div className="mx-auto max-w-3xl">
              <SectionEyebrow>Who we are</SectionEyebrow>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                An AI company focused on real business work
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
                <p>
                  Antarious AI develops Freya — an autonomous AI teammate designed to run day-to-day
                  marketing, sales, and finance tasks inside Antarious AI. She drafts posts, replies,
                  outreach, and payment reminders. You review and approve.
                </p>
                <p>
                  We are not building another generic chat box. Productivity tools help one person type
                  faster. Antarious changes how a small business operates — connecting posts, messages,
                  customers, and money in one place, while preserving the human accountability owners
                  need.
                </p>
                <p>
                  The same company principles that guide our broader Antarious platform — automation,
                  intelligence, control, and transparency — shape Freya for small businesses too.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="site-section bg-white dark:bg-transparent">
          <div className="site-container">
            <div className="mx-auto max-w-3xl">
              <SectionEyebrow>What we believe</SectionEyebrow>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                The principles that shape everything we build
              </h2>
              <ul className="mt-8 space-y-5">
                {beliefs.map((item) => (
                  <li
                    key={item.title}
                    className="rounded-2xl border border-black/8 bg-page/70 p-5 dark:border-white/10 dark:bg-white/[0.03] sm:p-6"
                  >
                    <h3 className="text-lg font-bold text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{item.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="site-section bg-page">
          <div className="site-container">
            <div className="mx-auto max-w-3xl">
              <SectionEyebrow>What we build</SectionEyebrow>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                Freya inside Antarious AI
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
                <p>
                  At the centre of Antarious AI is Freya. She monitors what needs attention, drafts the
                  next actions, and keeps your marketing, sales, and finance moving — without sending
                  anything until you approve.
                </p>
                <p>
                  For small businesses, that means social posts, customer replies, new leads, deal
                  follow-ups, invoices, and reminders in one connected flow. Running your business on
                  Antarious AI also builds a live funding profile for Antarious Finance when you are
                  ready to grow.
                </p>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={APP_URL}
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-bright to-cyan px-6 py-3 text-sm font-bold text-white transition-transform hover:scale-[1.02]"
                >
                  Open Antarious AI →
                </a>
                <a
                  href="/funding"
                  className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-page dark:border-white/12 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                >
                  How funding works
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="site-section bg-white dark:bg-transparent">
          <div className="site-container">
            <div className="mx-auto max-w-3xl">
              <SectionEyebrow>Our commitment to trust</SectionEyebrow>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                The four principles we are accountable to
              </h2>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {principles.map((item) => (
                  <li key={item.id}>
                    <a
                      href={
                        item.id === "human-approval"
                          ? "/trust/human-approval"
                          : item.id === "audit-trail"
                            ? "/trust/audit-trail"
                            : item.id === "control"
                              ? "/trust/role-based-control"
                              : "/trust/security"
                      }
                      className="block h-full scroll-mt-28 rounded-2xl border border-black/8 bg-page/70 p-5 transition-colors hover:border-cyan/30 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan/40 sm:p-6"
                    >
                      <h3 className="text-base font-bold text-ink sm:text-lg">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
                      <p className="mt-3 text-xs font-semibold text-cyan-bright">Read more →</p>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="site-section bg-page">
          <div className="site-container">
            <div className="mx-auto max-w-3xl text-center">
              <SectionEyebrow>Contact</SectionEyebrow>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                How to reach Antarious
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-base text-muted">
                Prefer a dedicated page? Visit{" "}
                <a href="/company/contact" className="font-semibold text-cyan-bright hover:underline">
                  Contact
                </a>
                . Or email{" "}
                <a href="mailto:hello@antarious.com" className="font-semibold text-cyan-bright hover:underline">
                  hello@antarious.com
                </a>{" "}
                — we route it to the right team.
              </p>
              <div className="mt-8 grid gap-3 text-left sm:grid-cols-2">
                {[
                  { label: "Sales & product", email: "sales@antarious.com", detail: "Walkthroughs, plans, and fit" },
                  { label: "Partnerships", email: "partnerships@antarious.com", detail: "Integrations and collaborators" },
                  { label: "Support", email: "support@antarious.com", detail: "Help with your account" },
                  { label: "Legal", email: "legal@antarious.com", detail: "Contracts and policy" },
                ].map((item) => (
                  <a
                    key={item.email}
                    href={`mailto:${item.email}`}
                    className="rounded-2xl border border-black/8 bg-white p-4 transition-colors hover:border-cyan/30 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan/40"
                  >
                    <p className="text-sm font-bold text-ink">{item.label}</p>
                    <p className="mt-1 text-sm text-cyan-bright">{item.email}</p>
                    <p className="mt-1 text-xs text-muted">{item.detail}</p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ThemeToggle />
    </>
  );
}
