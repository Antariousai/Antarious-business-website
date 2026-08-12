"use client";

import dynamic from "next/dynamic";

const FreyaOfficeScene = dynamic(() => import("@/components/freya-office/FreyaOfficeScene"), {
  ssr: false,
  loading: () => (
    <div className="freya-office-scene relative mx-auto aspect-video w-full max-w-6xl animate-pulse rounded-2xl bg-black/[0.04]" />
  ),
});

export function HeroOfficeScene() {
  return <FreyaOfficeScene />;
}
