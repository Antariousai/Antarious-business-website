"use client";

import type { ReactNode } from "react";
import { FreyaAvatar } from "@/components/FreyaAvatar";

const nav = [
  { label: "Home", icon: "☀️" },
  { label: "Posts", icon: "📱" },
  { label: "Messages", icon: "💬" },
  { label: "Customers", icon: "🎯" },
  { label: "Money", icon: "💰" },
];

export function AppMiniShell({
  active,
  children,
  search = "Ask Freya or jump to Home, Posts…",
}: {
  active: (typeof nav)[number]["label"];
  children: ReactNode;
  search?: string;
}) {
  return (
    <div className="flex h-full min-h-[280px] overflow-hidden rounded-xl border border-black/8 bg-[#f0f4f8] text-ink shadow-inner sm:min-h-[300px]">
      <aside className="hidden w-[52px] shrink-0 flex-col border-r border-black/6 bg-[#0b131e] py-3 sm:flex">
        {nav.map((item) => (
          <div
            key={item.label}
            className={`mx-1.5 mb-1 flex flex-col items-center rounded-lg px-1 py-2 text-[8px] font-semibold ${
              item.label === active ? "bg-white/12 text-white" : "text-white/45"
            }`}
          >
            <span className="text-sm">{item.icon}</span>
            <span className="mt-0.5 leading-none">{item.label.slice(0, 5)}</span>
          </div>
        ))}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center gap-2 border-b border-black/5 bg-white px-2.5 py-2">
          <div className="min-w-0 flex-1 truncate rounded-lg bg-[#f4f8fc] px-2.5 py-1.5 text-[9px] text-muted">
            {search}
          </div>
          <FreyaAvatar size={22} className="shrink-0 ring-1 ring-cyan/20" />
        </div>
        <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>
      </div>
    </div>
  );
}
