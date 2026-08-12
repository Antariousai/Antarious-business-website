"use client";

import Image from "next/image";
import { FREYA_OFFICE_GRID, FREYA_OFFICE_IMAGE, FREYA_OFFICE_TOUR } from "@/data/freyaOfficeZones";
import { OfficeAmbientLayer } from "@/components/freya-office/OfficeAmbientLayer";
import { OfficeZone } from "@/components/freya-office/OfficeZone";
import { FreyaPose } from "@/components/freya-office/FreyaPose";
import { useOfficeTour } from "@/components/freya-office/useOfficeTour";

const accentHud: Record<string, string> = {
  green: "freya-game-hud--green",
  pink: "freya-game-hud--pink",
  cyan: "freya-game-hud--cyan",
  coral: "freya-game-hud--coral",
};

export function FreyaOfficeScene() {
  const {
    zone,
    zoneIndex,
    zoneCount,
    poseIndex,
    message,
    bubbleVisible,
    goToZone,
  } = useOfficeTour();

  return (
    <div className="freya-office-game mx-auto w-full max-w-6xl">
      <div className="freya-game-shell">
        <div className={`freya-game-hud ${accentHud[zone.accent]}`}>
          <div className="freya-game-hud__left">
            <span className="freya-game-hud__pill">Freya&apos;s office</span>
            <span className="freya-game-hud__quest">
              <span className="freya-game-hud__icon" aria-hidden>
                {zone.icon}
              </span>
              {zone.quest}
            </span>
          </div>
          <div className="freya-game-hud__right">
            <span className="freya-game-hud__level">
              Room {zoneIndex + 1}/{zoneCount}
            </span>
            <span className="freya-game-hud__live" aria-hidden>
              <span className="freya-game-hud__live-dot" />
              Live
            </span>
          </div>
        </div>

        <div className="freya-office-scene relative w-full">
          <div className="freya-office-frame relative aspect-video w-full">
            <Image
              src={FREYA_OFFICE_IMAGE}
              alt="Isometric office with finance, content, support, and sales areas"
              fill
              priority
              unoptimized
              sizes="(min-width: 1024px) 1152px, 100vw"
              className="freya-office-image pointer-events-none select-none object-cover object-center"
              draggable={false}
            />

            <OfficeAmbientLayer />

            <div className="freya-office-edge-fade" aria-hidden />

            <div
              key={`${zone.id}-${poseIndex}`}
              className="freya-pose-anchor"
              style={{ left: zone.freya.left, bottom: zone.freya.bottom }}
            >
              <div className="freya-pose-enter h-full w-full">
                <div className="freya-pose-hover freya-pose-game">
                  <FreyaPose poseIndex={poseIndex} />
                </div>
              </div>
            </div>

            <div className="absolute inset-0 z-[2] grid grid-cols-2 grid-rows-2">
              {FREYA_OFFICE_GRID.map((z) => (
                <OfficeZone
                  key={z.id}
                  zone={z}
                  message={message}
                  isActive={zone.id === z.id}
                  bubbleVisible={bubbleVisible}
                  onSelect={() => goToZone(FREYA_OFFICE_TOUR.findIndex((t) => t.id === z.id))}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="freya-game-progress" role="tablist" aria-label="Office rooms">
          {FREYA_OFFICE_TOUR.map((z, i) => (
            <button
              key={z.id}
              type="button"
              role="tab"
              aria-selected={zoneIndex === i}
              className={`freya-game-progress__step freya-game-progress__step--${z.accent} ${
                zoneIndex === i ? "freya-game-progress__step--active" : ""
              }`}
              onClick={() => goToZone(i)}
            >
              <span className="freya-game-progress__icon" aria-hidden>
                {z.icon}
              </span>
              <span className="freya-game-progress__label">{z.title}</span>
            </button>
          ))}
        </div>

        <p className="freya-game-hint">Freya hops room to room automatically</p>
      </div>
    </div>
  );
}

export default FreyaOfficeScene;
