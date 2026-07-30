type LogoVariant = "light" | "dark";

const sources: Record<LogoVariant, { src: string; width: number; height: number }> = {
  light: { src: "/logo-clean.png", width: 1024, height: 148 },
  dark: { src: "/logo-dark.png", width: 1024, height: 148 },
};

export function Logo({
  variant = "light",
  height = 24,
}: {
  variant?: LogoVariant;
  height?: number;
}) {
  const { src, width, height: intrinsicHeight } = sources[variant];
  const intrinsicWidth = Math.round((width / intrinsicHeight) * height);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt="Antarious AI"
      width={intrinsicWidth}
      height={height}
      className="block shrink-0"
      style={{
        height,
        width: intrinsicWidth,
        maxWidth: "none",
        imageRendering: "auto",
      }}
      decoding="async"
    />
  );
}
