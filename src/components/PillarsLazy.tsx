"use client";

import dynamic from "next/dynamic";

export const PillarsLazy = dynamic(
  () => import("@/components/Pillars").then((mod) => mod.Pillars),
  {
    ssr: false,
    loading: () => (
      <section className="site-section bg-page">
        <div className="site-container">
          <div className="mx-auto h-[420px] max-w-3xl animate-pulse rounded-3xl bg-black/[0.04]" />
        </div>
      </section>
    ),
  }
);
