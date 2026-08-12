import { SectionEyebrow } from "@/components/SectionEyebrow";
import { FaqAccordion } from "@/components/FaqAccordion";

export const fundingFaqs = [
  {
    question: "How is this different from a bank loan?",
    answer:
      "Banks look at your past credit history and often need collateral. Antarious Finance looks at live business activity in Antarious AI — sales, cash flow, and growth — to build a forward-looking funding profile.",
  },
  {
    question: "Do I need collateral or a credit score?",
    answer:
      "No. Funding is collateral-free and built from how you actually run your business today, not old bank statements or pledged assets.",
  },
  {
    question: "What funding can I access?",
    answer:
      "Working capital for daily operations, invoice financing to unlock cash from unpaid invoices, and growth capital for inventory, marketing, or expansion.",
  },
  {
    question: "How fast can I get funded?",
    answer:
      "Because your data is already live in Antarious AI, evaluation is much faster than traditional bank processes. Once your profile is ready, you get a tailored offer and onboard digitally.",
  },
];

export function FundingFaq() {
  return (
    <section id="faq" className="site-section bg-white" aria-labelledby="funding-faq-heading">
      <div className="site-container-narrow">
        <div className="site-heading">
          <SectionEyebrow>FAQ</SectionEyebrow>
          <h2 id="funding-faq-heading" className="mt-3 text-[1.625rem] font-extrabold tracking-tight text-ink sm:text-4xl">
            Common questions
          </h2>
        </div>

        <FaqAccordion items={fundingFaqs} className="mt-8" />
      </div>
    </section>
  );
}
