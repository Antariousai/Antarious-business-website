import { APP_URL } from "@/data/demo";
import { FreyaAvatar } from "@/components/FreyaAvatar";

export function CTA() {
  return (
    <section id="cta" className="bg-white px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sidebar via-[#0f1e30] to-[#0a1628] p-10 sm:p-14">
          <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-pink/20 blur-3xl" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-cyan/20 blur-3xl" />

          <FreyaAvatar
            size={64}
            className="relative mx-auto ring-4 ring-white/10 shadow-lg"
          />

          <h2 className="relative mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Ready to stop doing marketing and sales yourself?
          </h2>
          <p className="relative mx-auto mt-4 max-w-md text-lg text-white/70">
            Start free on Antarious AI. Freya writes, replies, and follows up — you just approve.
          </p>
          <a
            href={APP_URL}
            className="relative mt-8 inline-flex rounded-full bg-gradient-to-r from-cyan-bright to-cyan px-10 py-4 text-base font-bold text-white btn-glow-cyan transition-transform hover:scale-105"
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
