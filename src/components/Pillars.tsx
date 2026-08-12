"use client";

import { useState } from "react";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { ProductTabArt } from "@/components/product/ProductTabArt";

const tabs = [
  {
    id: "finance",
    label: "Finance",
    title: "Handles your money",
    description: "Freya chases overdue invoices and drafts reminders. You tap Approve — money comes in without awkward emails.",
    tint: "card-tint-green",
    accent: "text-green",
    activeBorder: "border-green/40",
    activeBg: "bg-green/10",
    bar: "from-green-hot/70 via-green/40 to-transparent",
    dot: "bg-green",
  },
  {
    id: "posts",
    label: "Posts",
    title: "Posts for you",
    description: "Tell Freya your idea in one sentence. She writes the caption and schedules it — you add your photo and tap Publish.",
    tint: "card-tint-pink",
    accent: "text-pink-hot",
    activeBorder: "border-pink/40",
    activeBg: "bg-pink/10",
    bar: "from-pink-hot/70 via-pink/40 to-transparent",
    dot: "bg-pink",
  },
  {
    id: "messages",
    label: "Messages",
    title: "Replies to customers",
    description: "Every DM gets a reply drafted in your voice. Nothing sends until you review and tap Approve & send.",
    tint: "card-tint-cyan",
    accent: "text-cyan-bright",
    activeBorder: "border-cyan/40",
    activeBg: "bg-cyan/10",
    bar: "from-cyan-bright/70 via-cyan/40 to-transparent",
    dot: "bg-cyan",
  },
  {
    id: "sales",
    label: "Customers",
    title: "Finds new customers",
    description: "Freya spots buyers in your DMs, creates deals, and writes outreach. You approve — she moves leads through your pipeline.",
    tint: "card-tint-orange",
    accent: "text-orange",
    activeBorder: "border-orange/40",
    activeBg: "bg-orange/10",
    bar: "from-orange-hot/70 via-orange/40 to-transparent",
    dot: "bg-orange",
  },
] as const;

type TabId = (typeof tabs)[number]["id"];

export function Pillars() {
  const [active, setActive] = useState<TabId>("finance");
  const current = tabs.find((t) => t.id === active)!;

  return (
    <section id="product" className="site-section bg-page">
      <div className="section-glow pointer-events-none absolute inset-0" />
      <div className="site-container">
        <div className="site-heading">
          <SectionEyebrow>The product</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Marketing and sales,{" "}
            <span className="text-gradient-cyan">handled while you run the shop</span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-lg text-muted">
            Freya chases invoices, writes posts, replies to DMs, and finds leads — you just approve.
          </p>
        </div>

        <div className="mt-10 lg:mt-12">
          <div
            className="flex gap-2 overflow-x-auto pb-1 scrollbar-none sm:justify-center"
            role="tablist"
            aria-label="Product areas"
          >
            {tabs.map((tab) => {
              const isActive = tab.id === active;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`product-panel-${tab.id}`}
                  id={`product-tab-${tab.id}`}
                  onClick={() => setActive(tab.id)}
                  className={`shrink-0 rounded-full border px-4 py-2.5 text-sm font-bold transition-all sm:px-5 ${
                    isActive
                      ? `${tab.activeBorder} ${tab.activeBg} ${tab.accent} shadow-sm`
                      : "border-black/8 bg-white text-muted hover:border-black/12 hover:text-ink"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${isActive ? tab.dot : "bg-muted/30"}`} />
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id={`product-panel-${active}`}
            role="tabpanel"
            aria-labelledby={`product-tab-${active}`}
            className={`card-shadow relative mt-5 overflow-hidden rounded-3xl border transition-colors duration-300 ${current.tint}`}
          >
            <div
              className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${current.bar}`}
              aria-hidden
            />

            <div className="grid items-stretch lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
              <div className="flex min-h-[360px] flex-col p-2 sm:min-h-[400px] lg:min-h-[440px]">
                <ProductTabArt key={active} id={active} />
              </div>

              <div className="flex flex-col justify-center border-t border-black/5 p-6 sm:p-8 lg:border-l lg:border-t-0">
                <span className={`text-[10px] font-bold uppercase tracking-widest ${current.accent}`}>
                  {current.label}
                </span>
                <h3 className="mt-2 text-2xl font-extrabold text-ink sm:text-3xl">{current.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted">{current.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActive(tab.id)}
                      className={`h-2 rounded-full transition-all ${
                        tab.id === active ? `w-6 ${tab.dot}` : "w-2 bg-black/10 hover:bg-black/20"
                      }`}
                      aria-label={`Show ${tab.label}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
