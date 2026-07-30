import { FinanceCta } from "@/components/FinanceCta";

export function FundingCta() {
  return (
    <section className="bg-page px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sidebar via-[#0f1e30] to-[#0a1628] p-10 sm:p-14">
          <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-green/20 blur-3xl" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-cyan/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-10 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-pink/15 blur-3xl" />

          <p className="relative mb-4 inline-block rounded-full border border-green/30 bg-green/10 px-4 py-1.5 text-sm font-semibold text-green">
            Antarious Finance
          </p>

          <h2 className="relative text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Ready to get{" "}
            <span className="text-gradient-cyan">funded?</span>
          </h2>
          <p className="relative mx-auto mt-4 max-w-md text-lg text-white/70">
            Collateral-free funding based on where your business is going — not where
            it&apos;s been. Apply through Antarious Finance.
          </p>
          <FinanceCta className="relative mt-8 px-10 py-4 text-base">
            Get funded on Antarious Finance →
          </FinanceCta>
          <p className="relative mt-5 text-sm text-white/40">
            No credit card required to start building your profile
          </p>
        </div>
      </div>
    </section>
  );
}
