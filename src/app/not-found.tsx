import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ThemeToggle } from "@/components/ThemeToggle";
import { FreyaAvatar } from "@/components/FreyaAvatar";
import { APP_URL } from "@/data/demo";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="relative overflow-hidden bg-white pb-16 pt-[max(5.5rem,calc(env(safe-area-inset-top)+4.5rem))] dark:bg-transparent sm:pb-24 sm:pt-28"
      >
        <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-cyan/12 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 top-32 h-64 w-64 rounded-full bg-pink/10 blur-3xl" />

        <div className="site-container relative">
          <div className="mx-auto max-w-xl text-center">
            <FreyaAvatar size={88} className="mx-auto ring-4 ring-cyan/15 shadow-lg" />
            <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-bright">
              404
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
              This page isn’t here
            </h1>
            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted sm:text-lg">
              Freya checked Home, Posts, and Messages — this URL isn’t in the workspace. Head back, get
              help, or open the app.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="/"
                className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-cyan-bright to-cyan px-6 py-3 text-sm font-bold text-white transition-transform hover:scale-[1.02] sm:w-auto"
              >
                Back to home →
              </a>
              <a
                href="/resources/help-center"
                className="inline-flex w-full items-center justify-center rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-page dark:border-white/12 dark:bg-white/5 dark:text-white sm:w-auto"
              >
                Help Centre
              </a>
              <a
                href={APP_URL}
                className="inline-flex w-full items-center justify-center rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-page dark:border-white/12 dark:bg-white/5 dark:text-white sm:w-auto"
              >
                Open Antarious AI
              </a>
            </div>

            <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-muted">
              <li>
                <a href="/funding" className="font-semibold text-cyan-bright hover:underline">
                  Funding
                </a>
              </li>
              <li>
                <a href="/about" className="font-semibold text-cyan-bright hover:underline">
                  About
                </a>
              </li>
              <li>
                <a href="/faq/comprehensive" className="font-semibold text-cyan-bright hover:underline">
                  FAQ
                </a>
              </li>
              <li>
                <a href="/company/contact" className="font-semibold text-cyan-bright hover:underline">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
      <ThemeToggle />
    </>
  );
}
