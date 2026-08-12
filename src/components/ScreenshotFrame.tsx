import Image from "next/image";

export const SCREENSHOT_WIDTH = 4096;
export const SCREENSHOT_HEIGHT = 1844;

export function ScreenshotFrame({
  src,
  alt,
  label,
  labelClass = "bg-cyan/10 text-cyan-bright",
  borderClass = "border-black/8",
  priority = false,
  width = SCREENSHOT_WIDTH,
  height = SCREENSHOT_HEIGHT,
  sizes = "(min-width: 1536px) 1400px, (min-width: 1024px) 92vw, 100vw",
  className = "",
}: {
  src: string;
  alt: string;
  label?: string;
  labelClass?: string;
  borderClass?: string;
  priority?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  className?: string;
}) {
  return (
    <div
      className={`screenshot-frame screenshot-showcase w-full overflow-hidden rounded-2xl border-2 bg-white sm:rounded-3xl ${borderClass} ${className}`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-black/5 bg-gradient-to-r from-[#f0f4f8] to-white px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        {label && (
          <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold sm:text-xs ${labelClass}`}>
            {label}
          </span>
        )}
      </div>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        quality={100}
        unoptimized
        sizes={sizes}
        priority={priority}
        className="screenshot-img block h-auto w-full"
      />
    </div>
  );
}
