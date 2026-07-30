import { SectionEyebrow } from "@/components/SectionEyebrow";
import { FaqAccordion } from "@/components/FaqAccordion";

const faqs = [
  {
    question: "How is Antarious Finance different from a bank?",
    answer:
      "Traditional finance is retrospective — it looks at your past credit history, demands collateral, and takes weeks to decide. Antarious Finance is prospective. We evaluate where your business is going based on live activity from Antarious AI, and funding can be collateral-free.",
  },
  {
    question: "Do I need collateral or a perfect credit history?",
    answer:
      "No. Antarious Finance is built for businesses that banks overlook — no formal credit file, no assets to pledge. Your funding profile is built from how you actually run your business today, not old bank statements.",
  },
  {
    question: "What does Antarious actually evaluate?",
    answer:
      "Sales momentum, cash flow capacity, growth trajectory, operational strength, and business activity — all captured live inside Antarious AI. We assess your potential and operating data, not just whether you've borrowed before.",
  },
  {
    question: "What types of funding are available?",
    answer:
      "Working capital for day-to-day operations, invoice financing to unlock cash from unpaid invoices, and growth capital for inventory, marketing, or expansion — all sized to what your business can support.",
  },
  {
    question: "How fast can I get funded?",
    answer:
      "Because your business data is already live in Antarious AI, evaluation is much faster than traditional bank processes. Once your profile is ready, you receive a tailored offer and can onboard digitally.",
  },
  {
    question: "Does my profile travel if I move or expand?",
    answer:
      "Yes. Your funding profile is portable — built from behavioural data, not tied to a single location. Your business reputation goes with you.",
  },
];

export function FundingFaq() {
  return (
    <section className="relative overflow-hidden bg-page px-5 py-16 sm:px-8 sm:py-20">
      <div className="section-glow pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-3xl">
        <div className="text-center">
          <SectionEyebrow>FAQ</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Funding questions
          </h2>
        </div>

        <FaqAccordion items={faqs} className="mt-10" />
      </div>
    </section>
  );
}
