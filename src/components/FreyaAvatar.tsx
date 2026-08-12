const FREYA_AVATAR = "/images/freya-avatar.png";

export function FreyaAvatar({
  size = 40,
  showOnline = false,
  className = "",
}: {
  size?: number;
  showOnline?: boolean;
  className?: string;
}) {
  const onlineSize = Math.max(8, Math.round(size * 0.28));
  const onlineBorder = Math.max(1, Math.round(size * 0.06));

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full bg-white ${className}`}
      style={{ width: size, height: size }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={FREYA_AVATAR}
        alt="Freya — AI Manager for Antarious AI"
        width={size}
        height={size}
        className="h-full w-full object-cover object-center"
        draggable={false}
      />
      {showOnline ? (
        <span
          className="absolute bottom-0 right-0 rounded-full bg-online"
          style={{
            width: onlineSize,
            height: onlineSize,
            borderWidth: onlineBorder,
            borderStyle: "solid",
            borderColor: "#fff",
          }}
          aria-hidden
        />
      ) : null}
    </div>
  );
}
