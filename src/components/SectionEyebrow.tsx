import type { ReactNode } from "react";

export function SectionEyebrow({
  children,
  onDark = false,
}: {
  children: ReactNode;
  onDark?: boolean;
}) {
  return (
    <p
      className={`text-xs font-bold uppercase tracking-widest ${
        onDark ? "text-cyan" : "text-cyan-bright"
      }`}
    >
      {children}
    </p>
  );
}
