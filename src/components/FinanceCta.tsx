import type { ReactNode } from "react";
import { FINANCE_URL } from "@/data/demo";

type FinanceCtaProps = {
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export function FinanceCta({
  children,
  variant = "primary",
  className = "",
}: FinanceCtaProps) {
  const base =
    variant === "primary"
      ? "inline-flex rounded-full bg-gradient-to-r from-green-hot to-green px-8 py-3.5 text-sm font-bold text-white btn-glow-green transition-transform hover:scale-105"
      : "inline-flex rounded-full border border-black/10 bg-page px-8 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-white";

  return (
    <a
      href={FINANCE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${className}`}
    >
      {children}
    </a>
  );
}
