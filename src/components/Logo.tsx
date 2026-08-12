import Image from "next/image";

const LOGO_ASPECT = 1024 / 238;

type LogoVariant = "light" | "dark";

const LOGO_SRC: Record<LogoVariant, string> = {
  dark: "/images/logo-antarious-dark.png",
  light: "/images/logo-antarious-light.png",
};

export function Logo({
  variant = "dark",
  height = 28,
  className = "",
}: {
  variant?: LogoVariant;
  height?: number;
  className?: string;
}) {
  const width = Math.round(height * LOGO_ASPECT);
  const sized = !className.includes("h-");

  return (
    <Image
      src={LOGO_SRC[variant]}
      alt="Antarious AI"
      width={width}
      height={height}
      priority
      unoptimized
      className={`block shrink-0 object-contain object-left ${className}`}
      style={sized ? { height, width, maxWidth: "none" } : undefined}
    />
  );
}
