import type { CSSProperties, ReactNode } from "react";

export type SceneStep = {
  beat: string;
  freya: string;
  you: string;
};

export function SceneProgress({
  steps,
  current,
  barClass,
}: {
  steps: SceneStep[];
  current: number;
  barClass: string;
}) {
  return (
    <div className="mb-2 flex gap-0.5">
      {steps.map((_, i) => (
        <div
          key={i}
          className={`h-1 flex-1 rounded-full transition-all duration-300 ${
            i <= current ? barClass : "bg-black/8"
          }`}
        />
      ))}
    </div>
  );
}

export function SceneActionPanel({
  step,
  accentClass,
  barClass,
  children,
}: {
  step: SceneStep;
  accentClass: string;
  barClass: string;
  children?: ReactNode;
}) {
  return (
    <div className="shrink-0 border-t border-black/6 bg-white px-3 py-2.5 sm:px-3.5">
      <p className={`text-[11px] font-extrabold leading-snug sm:text-xs ${accentClass}`}>{step.beat}</p>
      <div className="mt-1.5 flex flex-col gap-1 sm:flex-row sm:gap-4">
        <p className="text-[10px] leading-snug text-ink/90 sm:text-[11px]">
          <span className={`mr-1 rounded px-1 py-px text-[9px] font-bold text-white ${barClass}`}>Freya</span>
          {step.freya}
        </p>
        <p className="text-[10px] leading-snug text-muted sm:text-[11px]">
          <span className="mr-1 rounded bg-black/8 px-1 py-px text-[9px] font-bold text-ink">You</span>
          {step.you}
        </p>
      </div>
      {children && <div className="mt-2">{children}</div>}
    </div>
  );
}

export function DemoHighlight({
  active,
  label,
  className = "",
  style,
}: {
  active: boolean;
  label: string;
  className?: string;
  style: CSSProperties;
}) {
  if (!active) return null;
  return (
    <div
      className={`pointer-events-none absolute z-10 rounded-md ring-2 ring-cyan/70 ring-offset-1 ring-offset-white/80 ${className}`}
      style={style}
    >
      <span className="absolute -top-5 left-0 whitespace-nowrap rounded-full bg-cyan px-1.5 py-0.5 text-[8px] font-bold text-white shadow-sm">
        {label}
      </span>
    </div>
  );
}
