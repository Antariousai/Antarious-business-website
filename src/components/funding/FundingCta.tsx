import { FinanceCta } from "@/components/FinanceCta";

export function FundingCta() {
  return (
    <section className="site-section bg-page">
      <div className="site-container-narrow text-center">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-sidebar via-[#0f1e30] to-[#0a1628] p-8 sm:rounded-3xl sm:p-12">
          <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-green/20 blur-3xl" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-cyan/20 blur-3xl" />

          <h2 className="relative text-[1.625rem] font-extrabold tracking-tight text-white sm:text-3xl">
            Ready to get{" "}
            <span className="text-gradient-cyan">funded?</span>
          </h2>
          <p className="relative mx-auto mt-3 max-w-md text-[0.9375rem] text-white/70 sm:mt-4 sm:text-lg">
            Run your business in Antarious AI. Your profile builds automatically — apply when you&apos;re ready.
          </p>
          <FinanceCta className="relative mt-6 w-full px-8 py-3.5 sm:mt-8 sm:w-auto sm:px-10">
            Get funded →
          </FinanceCta>
          <p className="relative mt-4 text-xs text-white/40">
            No credit card required to start building your profile
          </p>
        </div>
      </div>
    </section>
  );
}
