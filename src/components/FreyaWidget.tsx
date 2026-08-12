"use client";

import { FreyaAvatar } from "@/components/FreyaAvatar";
import { APP_URL } from "@/data/demo";

export function FreyaWidget() {
  return (
    <a
      href={APP_URL}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-gradient-to-r from-cyan-bright to-cyan py-3 pl-3 pr-5 text-white btn-glow-cyan transition-all hover:scale-105"
      aria-label="Talk to Freya on Antarious AI"
    >
      <FreyaAvatar size={40} />
      <div>
        <div className="text-sm font-bold">Ask Freya</div>
        <div className="text-[10px] text-white/70">Antarious AI</div>
      </div>
    </a>
  );
}
