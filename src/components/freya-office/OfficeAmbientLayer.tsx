import { FREYA_OFFICE_AMBIENT } from "@/data/freyaOfficeAmbient";

export function OfficeAmbientLayer() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden>
      {FREYA_OFFICE_AMBIENT.map((spot) => (
        <div
          key={spot.id}
          className={`freya-ambient-${spot.kind}`}
          style={{
            left: spot.left,
            top: spot.top,
            width: spot.width,
            height: spot.height,
            animationDelay: spot.delay,
          }}
        />
      ))}
    </div>
  );
}
