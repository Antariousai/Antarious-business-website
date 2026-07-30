import { SectionEyebrow } from "@/components/SectionEyebrow";
import { FaqAccordion } from "@/components/FaqAccordion";

const faqs = [
  {
    question: "What is Antarious AI?",
    answer:
      "Antarious AI is the easiest marketing and sales tool for small businesses. Freya — your AI teammate inside the app — writes your posts, replies to customers, finds leads, and follows up. You review and approve everything.",
  },
  {
    question: "Who is Freya?",
    answer:
      "Freya is the AI inside Antarious AI. She handles your marketing and sales — drafting social posts, replying to messages, spotting leads, and chasing follow-ups. Nothing goes out without your approval.",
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
      "ChatGPT is a general chat tool. Antarious AI is built for running a business — Freya knows your customers, your posts, your pipeline, and your money. She doesn't just answer questions; she does the work and queues it for your approval.",
  },
  {
    question: "Does it handle invoices and payments too?",
    answer:
      "Yes. Freya tracks invoices, overdue payments, and bills alongside your marketing and sales. As you run the business in Antarious AI, your activity also builds a funding profile — so when you're ready for growth capital, Antarious Finance already understands your business.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="bg-page px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <SectionEyebrow>FAQ</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Common questions
          </h2>
        </div>

        <FaqAccordion items={faqs} className="mt-10" />
      </div>
    </section>
  );
}
