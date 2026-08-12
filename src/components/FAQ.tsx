import { SectionEyebrow } from "@/components/SectionEyebrow";
import { FaqAccordion } from "@/components/FaqAccordion";
import { APP_URL } from "@/data/demo";

export const homeFaqs = [
  {
    question: "What is Antarious AI?",
    answer:
      "Antarious AI is the easiest marketing and sales tool for small businesses. Freya — your AI teammate inside the app — writes your posts, replies to customers, finds leads, and follows up. You review and approve everything.",
  },
  {
    question: "Who is Freya?",
    answer:
      "Freya is your AI teammate inside Antarious. She handles your marketing and sales — drafting social posts, replying to messages, spotting leads, and chasing follow-ups. Nothing goes out without your approval.",
  },
  {
    question: "What does Freya actually do?",
    answer:
      "She writes and schedules your social posts, drafts replies to customer messages, finds new buyers from comments and DMs, and tracks who needs a follow-up. You tap Approve or Send — that's it.",
  },
  {
    question: "Do I need to be technical?",
    answer:
      "No. If you can use Instagram or email, you can use Antarious AI. Freya does the writing; you just approve. Most owners are up and running in minutes.",
  },
  {
    question: "Is it free to start?",
    answer:
      "Yes. You can start free on Antarious AI — no credit card required. Freya begins drafting posts, replies, and follow-ups from day one so you can see how it fits your business before committing.",
  },
  {
    question: "Can I edit what Freya writes?",
    answer:
      "Always. Freya drafts everything — posts, replies, outreach — and nothing is sent until you approve. Edit the wording, change the timing, or reject a suggestion entirely. You stay in control.",
  },
  {
    question: "What platforms does it work with?",
    answer:
      "Antarious AI connects your marketing and sales in one place — social posts, DMs, comments, customer messages, and follow-ups. Freya pulls context from how your business actually runs, not from a pile of disconnected apps.",
  },
  {
    question: "What kind of business is it for?",
    answer:
      "Small businesses that sell to customers — shops, cafes, salons, studios, trades, and local services. If you post on social, reply to messages, and chase leads yourself today, Antarious AI is built for you.",
  },
  {
    question: "How is this different from ChatGPT?",
    answer:
      "ChatGPT is a general chat tool. Antarious AI is built for running a business — Freya knows your customers, your posts, your pipeline, and your finances. She doesn't just answer questions; she does the work and queues it for your approval.",
  },
  {
    question: "Does it handle invoices and payments too?",
    answer:
      "Yes. Freya tracks invoices, overdue payments, and bills alongside your marketing and sales. As you run the business in Antarious AI, your activity also builds a funding profile — so when you're ready for growth capital, Antarious Finance already understands your business.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="site-section bg-page" aria-labelledby="faq-heading">
      <div className="site-container-narrow">
        <div className="site-heading">
          <SectionEyebrow>FAQ</SectionEyebrow>
          <h2 id="faq-heading" className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Common questions
          </h2>
          <p className="mt-3 text-sm text-muted sm:text-base">
            Short answers for owners getting started. For deeper product and trust questions, see the{" "}
            <a href="/faq/comprehensive" className="font-semibold text-cyan-bright hover:underline">
              comprehensive FAQ
            </a>{" "}
            or{" "}
            <a href="/resources/help-center" className="font-semibold text-cyan-bright hover:underline">
              Help Centre
            </a>
            .
          </p>
        </div>

        <FaqAccordion items={homeFaqs} className="mt-10" />

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <a
            href={APP_URL}
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-bright to-cyan px-6 py-3 text-sm font-bold text-white transition-transform hover:scale-[1.02]"
          >
            Get started free →
          </a>
          <a
            href="/resources/help-center"
            className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-page dark:border-white/12 dark:bg-white/5 dark:text-white"
          >
            Get help
          </a>
        </div>
      </div>
    </section>
  );
}
