"use client";

import { APP_URL } from "@/data/demo";
import { FreyaAvatar } from "@/components/FreyaAvatar";
import { FreyaOfficeScene } from "@/components/freya-office/FreyaOfficeScene";

const helps = [
  { label: "Posts & content", color: "text-pink-hot" },
  { label: "Customer replies", color: "text-cyan-bright" },
  { label: "New leads", color: "text-orange" },
  { label: "Invoices & Finance", color: "text-green" },
];

export function Hero() {
  return (
    <section
      id="hero"
      data-hero-theme="vibrant"
      className="relative overflow-hidden bg-white pb-6 pt-[max(4.5rem,calc(env(safe-area-inset-top)+3.75rem))] dark:bg-transparent sm:pb-14 md:pt-28"
    >
      <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-cyan/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-24 h-64 w-64 rounded-full bg-pink/10 blur-3xl" />

      <div className="site-container relative">
        <div className="mx-auto max-w-3xl text-center xl:max-w-4xl">
          <div className="mb-4 flex justify-center sm:mb-5">
            <FreyaAvatar size={52} className="ring-2 ring-cyan/25 shadow-md shadow-cyan/10" />
          </div>

          <h1 className="text-[1.625rem] font-extrabold leading-[1.12] tracking-tight text-ink dark:text-white sm:text-5xl lg:text-6xl xl:text-[3.5rem]">
            Your AI Manager for{" "}
            <span className="text-gradient-cyan">
              Marketing,
              <br />
              Sales & Finance
            </span>
          </h1>



          <p className="mx-auto mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-muted sm:mt-5 sm:text-lg">

            <strong className="font-extrabold text-ink dark:text-white">Freya</strong> is your AI teammate inside Antarious.

            She drafts your posts, replies, leads, and payment reminders —{" "}

            <strong className="font-bold text-ink">you just review and tap Approve.</strong>

          </p>



          <ul className="mx-auto mt-5 grid max-w-[18rem] grid-cols-2 gap-2 sm:max-w-none sm:mt-6 sm:flex sm:flex-wrap sm:items-center sm:justify-center">

            {helps.map((item) => (

              <li

                key={item.label}

                className="flex justify-center rounded-full border border-black/8 bg-page px-2.5 py-1 text-[0.6875rem] font-semibold text-ink dark:border-white/10 dark:bg-white/5 sm:px-3 sm:text-xs"

              >

                <span className={item.color}>●</span>&nbsp;{item.label}

              </li>

            ))}

          </ul>



          <div className="mt-6 flex flex-col items-stretch justify-center gap-2.5 sm:mt-8 sm:flex-row sm:items-center sm:gap-3">

            <a

              href={APP_URL}

              className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-cyan-bright to-cyan px-6 py-3.5 text-sm font-bold text-white btn-glow-cyan transition-transform active:scale-[0.98] sm:w-auto sm:px-8 sm:hover:scale-105"

            >

              Get started free →

            </a>

            <a

              href="#features"

              className="inline-flex w-full items-center justify-center rounded-full border border-black/10 bg-white px-6 py-3.5 text-sm font-semibold text-ink shadow-sm transition-colors active:bg-page dark:border-white/10 dark:bg-white/5 dark:active:bg-white/10 sm:w-auto sm:px-8 sm:hover:bg-page dark:sm:hover:bg-white/10"

            >

              See the product

            </a>

          </div>

        </div>



        <div className="mx-auto mt-8 max-w-2xl text-center sm:mt-12">

          <p className="text-[0.6875rem] font-bold uppercase tracking-widest text-muted-light sm:text-xs">

            Explore the office

          </p>

          <p className="mt-1.5 text-[0.8125rem] leading-snug text-muted sm:mt-2 sm:text-base">

            Watch Freya hop room to room — she pops up and shows exactly what she handles.

          </p>

        </div>



        <div className="mt-4 rounded-2xl border border-black/6 bg-white p-2 shadow-sm dark:border-white/8 dark:bg-surface min-[768px]:mt-8 min-[768px]:rounded-none min-[768px]:border-0 min-[768px]:bg-transparent min-[768px]:p-0 min-[768px]:shadow-none sm:mt-8">

          <FreyaOfficeScene />

        </div>

      </div>

    </section>

  );

}


