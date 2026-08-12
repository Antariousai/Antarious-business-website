import { ScreenshotFrame } from "@/components/ScreenshotFrame";

export function OnboardingPreview() {
  return (
    <section className="bg-white px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <ScreenshotFrame
            src="/screenshots/onboarding.png"
            alt="Freya onboarding — set up in under a minute"
            width={4096}
            height={1844}
            priority
          />
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-cyan-bright">
              Get started in 60 seconds
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Freya learns your business{" "}
              <span className="text-gradient-cyan">in one conversation.</span>
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              No forms. No setup calls. Tell Freya your name, your business,
              and what you want help with — she&apos;s ready on Home within a
              minute.
            </p>
            <div className="mt-8 space-y-4">
              {[
                "What should I call you?",
                "What's your business called?",
                "What do you want most help with?",
                "You're all set — Home is ready whenever you are.",
              ].map((step, i) => (
                <div key={step} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="text-sm text-ink">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
