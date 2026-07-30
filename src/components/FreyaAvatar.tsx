const FREYA_AVATAR = "/images/freya-avatar.png";

export function FreyaAvatar({
  size = 40,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full bg-white ${className}`}
      style={{ width: size, height: size }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={FREYA_AVATAR}
        alt="Freya"
        width={size}
        height={size}
        className="h-full w-full object-cover object-[center_12%]"
        decoding="async"
      />
    </div>
  );
}
