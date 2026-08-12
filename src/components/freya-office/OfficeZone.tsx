"use client";

import type { FreyaOfficeZone } from "@/data/freyaOfficeZones";

const accentRing: Record<FreyaOfficeZone["accent"], string> = {
  green: "freya-office-zone--green",
  pink: "freya-office-zone--pink",
  cyan: "freya-office-zone--cyan",
  coral: "freya-office-zone--coral",
};

export function OfficeZone({
  zone,
  message,
  isActive,
  bubbleVisible,
  onSelect,
}: {
  zone: FreyaOfficeZone;
  message: string;
  isActive: boolean;
  bubbleVisible: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={`freya-office-zone ${isActive ? `freya-office-zone--active ${accentRing[zone.accent]}` : ""}`}
      onClick={onSelect}
      aria-label={`${zone.title} — ${zone.quest}`}
      aria-pressed={isActive}
    >
      {isActive && (
        <>
          <div className="freya-office-zone__sparkle" aria-hidden />

          <div
            className={`freya-speech-bubble freya-speech-bubble--game freya-speech-bubble--${zone.accent} pointer-events-none absolute z-30 max-w-[min(12rem,46vw)] sm:max-w-[13.5rem] ${
              zone.bubble.align === "right" ? "freya-speech-bubble--right" : ""
            } ${bubbleVisible ? "freya-speech-bubble--visible" : ""}`}
            style={{ left: zone.bubble.left, top: zone.bubble.top }}
          >
            <p className="freya-speech-bubble__quest">
              <span aria-hidden>{zone.icon}</span> {zone.quest}
            </p>
            <p className="freya-speech-bubble__text">{message}</p>
          </div>
        </>
      )}
    </button>
  );
}
