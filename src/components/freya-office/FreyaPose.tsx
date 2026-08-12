import { OFFICE_FREYA_POSES } from "@/data/freyaPoses";

export function FreyaPose({ poseIndex }: { poseIndex: number }) {
  const src = OFFICE_FREYA_POSES[poseIndex] ?? OFFICE_FREYA_POSES[0];

  return (
    <div className="freya-pose-slot flex items-end justify-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        width={280}
        height={340}
        className="freya-pose-img object-contain object-bottom"
        decoding="async"
        draggable={false}
      />
    </div>
  );
}
