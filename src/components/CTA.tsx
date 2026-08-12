import { APP_URL } from "@/data/demo";
import { FreyaAvatar } from "@/components/FreyaAvatar";

export function CTA() {
  return (
    <section id="cta" className="site-section bg-white">
      <div className="site-container-narrow text-center">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-sidebar via-[#0f1e30] to-[#0a1628] p-8 sm:rounded-3xl sm:p-14">
          <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-pink/20 blur-3xl" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-cyan/20 blur-3xl" />

          <FreyaAvatar
            size={64}
            className="relative mx-auto ring-4 ring-white/10 shadow-lg"
          />

          <h2 className="relative mt-6 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Ready to stop doing marketing and sales yourself?
          </h2>
          <p className="relative mx-auto mt-4 max-w-md text-lg text-white/70">
            Start free on Antarious AI. Freya writes, replies, and follows up — you just approve.
          </p>
          <a
            href={APP_URL}
            className="relative mt-8 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-cyan-bright to-cyan px-8 py-4 text-base font-bold text-white btn-glow-cyan transition-transform hover:scale-105 sm:w-auto sm:px-10"
          >
            Get started free →
          </a>
          <p className="relative mt-5 text-sm text-white/40">
            No credit card required
          </p>
        </div>
      </div>
    </section>
  );
}
